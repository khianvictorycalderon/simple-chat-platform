import { useState } from "react";
import Avatar from "./Avatar";
import { fullName } from "../misc";
import type { ChatSummary, UserProfile } from "../types";

interface SidebarProps {
  currentUserProfile: UserProfile;
  users: UserProfile[];
  chatsByUid: Record<string, ChatSummary>;
  selectedUid: string | null;
  onSelectUser: (uid: string) => void;
  onEditProfile: () => void;
  onLogout: () => void;
}

export default function Sidebar({
  currentUserProfile, users, chatsByUid, selectedUid, onSelectUser, onEditProfile, onLogout
}: SidebarProps) {

  const [search, setSearch] = useState<string>("");

  const filteredUsers = users
    .filter((u) => fullName(u).toLowerCase().includes(search.toLowerCase()))
    // Users with an existing conversation float to the top, most recent first
    .sort((a, b) => {
      const aTime = chatsByUid[a.uid]?.lastMessageAt?.toMillis?.() || 0;
      const bTime = chatsByUid[b.uid]?.lastMessageAt?.toMillis?.() || 0;
      return bTime - aTime;
    });

  return (
    <aside
      className="
        h-full w-full lg:w-80 shrink-0
        bg-neutral-950 border-r border-red-900/60
        flex flex-col
      "
    >

      {/* Header */}
      <div className="px-5 py-4 border-b border-red-900/60">
        <h1 className="text-xl font-extrabold text-white">
          Chat <span className="text-red-500">App</span>
        </h1>
      </div>

      {/* Search */}
      <div className="px-4 pt-3">
        <input
          className="
            w-full bg-red-950/40 rounded-md p-2 text-sm text-white
            border border-red-900/60 outline-none
            focus:ring-2 focus:ring-red-600 focus:bg-red-950/70
            placeholder:text-neutral-500
          "
          type="text"
          placeholder="Search people..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Contact list */}
      <div className="flex-1 overflow-y-auto mt-3 px-2">
        {filteredUsers.length === 0 && (
          <p className="text-center text-neutral-500 text-sm mt-6 px-4">
            No one here yet. Once other people create accounts, they'll show up here.
          </p>
        )}

        {filteredUsers.map((u) => {
          const chat = chatsByUid[u.uid];
          const isSelected = selectedUid === u.uid;
          return (
            <button
              key={u.uid}
              onClick={() => onSelectUser(u.uid)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-md
                text-left cursor-pointer transition duration-200
                ${isSelected ? "bg-red-800/40 border border-red-600" : "hover:bg-red-950/50 border border-transparent"}
              `}
            >
              <Avatar user={u} />
              <div className="min-w-0 flex-1">
                <p className={`font-semibold truncate ${u.deleted ? "text-neutral-500 italic" : "text-white"}`}>
                  {u.deleted ? "Deleted account" : fullName(u)}
                </p>
                <p className="text-neutral-400 text-xs truncate">
                  {u.deleted ? "This person deleted their account" : (chat?.lastMessage || "Say hello \u{1F44B}")}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Own profile / account controls */}
      <div className="border-t border-red-900/60 px-4 py-3 flex items-center gap-3">
        <Avatar user={currentUserProfile} />
        <div className="min-w-0 flex-1">
          <p className="text-white font-semibold truncate">{fullName(currentUserProfile)}</p>
          <p className="text-neutral-500 text-xs truncate">{currentUserProfile.email}</p>
        </div>

        {/* Edit profile */}
        <button
          onClick={onEditProfile}
          title="Edit profile"
          className="
            cursor-pointer shrink-0 p-2 rounded-md
            text-neutral-400 hover:text-white hover:bg-red-900/40
            transition duration-200
          "
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          title="Log out"
          className="
            cursor-pointer shrink-0 p-2 rounded-md
            text-neutral-400 hover:text-red-400 hover:bg-red-900/40
            transition duration-200
          "
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="M16 17l5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
        </button>
      </div>

    </aside>
  );
}
