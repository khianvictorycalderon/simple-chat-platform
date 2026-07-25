import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  addDoc,
  setDoc,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { getChatId } from "../misc";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import EditProfileModal from "../components/EditProfileModal";
import type { ChatMessage, ChatSummary, UserProfile } from "../types";

export default function ProgramPage() {

  const uid = auth.currentUser!.uid;

  const [currentUserProfile, setCurrentUserProfile] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [chatsByUid, setChatsByUid] = useState<Record<string, ChatSummary>>({});
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);

  // Subscribe to your own profile
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "users", uid), (snap) => {
      if (snap.exists()) {
        setCurrentUserProfile({ uid: snap.id, ...(snap.data() as Omit<UserProfile, "uid">) });
      }
    });
    return unsubscribe;
  }, [uid]);

  // Subscribe to every user, so people can be messaged
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "users"), (snap) => {
      const list: UserProfile[] = [];
      snap.forEach((d) => {
        if (d.id === uid) return;
        list.push({ uid: d.id, ...(d.data() as Omit<UserProfile, "uid">) });
      });
      setUsers(list);
    });
    return unsubscribe;
  }, [uid]);

  // Subscribe to your conversations, keyed by the other participant's uid
  useEffect(() => {
    const q = query(collection(db, "chats"), where("participants", "array-contains", uid));
    const unsubscribe = onSnapshot(q, (snap) => {
      const map: Record<string, ChatSummary> = {};
      snap.forEach((d) => {
        const data = d.data() as Omit<ChatSummary, "id">;
        const otherUid = data.participants.find((p) => p !== uid);
        if (otherUid) map[otherUid] = { id: d.id, ...data };
      });
      setChatsByUid(map);
    });
    return unsubscribe;
  }, [uid]);

  // Subscribe to messages of the currently open conversation
  useEffect(() => {
    if (!selectedUid) {
      setMessages([]);
      return;
    }
    const chatId = getChatId(uid, selectedUid);
    const q = query(collection(db, "chats", chatId, "messages"), orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(q, (snap) => {
      const list: ChatMessage[] = [];
      snap.forEach((d) => list.push({ id: d.id, ...(d.data() as Omit<ChatMessage, "id">) }));
      setMessages(list);
    });
    return unsubscribe;
  }, [uid, selectedUid]);

  const handleSend = async (text: string) => {
    if (!selectedUid) return;
    const chatId = getChatId(uid, selectedUid);

    // Make sure the chat "envelope" exists / is up to date
    await setDoc(
      doc(db, "chats", chatId),
      {
        participants: [uid, selectedUid].sort(),
        lastMessage: text,
        lastMessageAt: serverTimestamp(),
      },
      { merge: true }
    );

    await addDoc(collection(db, "chats", chatId, "messages"), {
      senderId: uid,
      text,
      createdAt: serverTimestamp(),
    });
  };

  const handleSaveProfile = async (updates: { firstName: string; lastName: string }) => {
    await setDoc(doc(db, "users", uid), updates, { merge: true });
  };

  const handleLogout = () => signOut(auth);

  // Known profiles, plus placeholders for any conversation whose other
  // participant deleted their account (their messages are kept, but their
  // `users` document no longer exists).
  const contacts: UserProfile[] = [
    ...users,
    ...Object.keys(chatsByUid)
      .filter((otherUid) => !users.some((u) => u.uid === otherUid))
      .map((otherUid) => ({
        uid: otherUid,
        firstName: "Deleted",
        lastName: "Account",
        email: "",
        deleted: true,
      })),
  ];

  const selectedUser = contacts.find((u) => u.uid === selectedUid) || null;

  if (!currentUserProfile) return null;

  return (
    <div className="h-screen w-full flex bg-neutral-900 overflow-hidden">

      {/* Sidebar: hidden on mobile once a conversation is open */}
      <div className={`h-full ${selectedUid ? "hidden lg:flex" : "flex"} w-full lg:w-auto`}>
        <Sidebar
          currentUserProfile={currentUserProfile}
          users={contacts}
          chatsByUid={chatsByUid}
          selectedUid={selectedUid}
          onSelectUser={setSelectedUid}
          onEditProfile={() => setIsEditingProfile(true)}
          onLogout={handleLogout}
        />
      </div>

      {/* Chat area */}
      <div className={`h-full flex-1 ${selectedUid ? "flex" : "hidden lg:flex"} flex-col`}>
        {selectedUser ? (
          <>
            {/* Mobile back button */}
            <button
              onClick={() => setSelectedUid(null)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 text-sm text-red-400 bg-neutral-950 border-b border-red-900/60"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <div className="flex-1 min-h-0">
              <ChatWindow
                currentUid={uid}
                otherUser={selectedUser}
                messages={messages}
                onSend={handleSend}
              />
            </div>
          </>
        ) : (
          <div className="h-full w-full flex items-center justify-center">
            <div className="text-center px-6">
              <h2 className="text-2xl font-bold text-white">
                Pick someone to <span className="text-red-500">chat</span> with
              </h2>
              <p className="text-neutral-500 mt-2">Select a person from the list to start messaging.</p>
            </div>
          </div>
        )}
      </div>

      {isEditingProfile && currentUserProfile && (
        <EditProfileModal
          profile={currentUserProfile}
          onClose={() => setIsEditingProfile(false)}
          onSave={handleSaveProfile}
        />
      )}

    </div>
  );
}
