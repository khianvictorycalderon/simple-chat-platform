import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar";
import { fullName } from "../misc";
import type { ChatMessage, UserProfile } from "../types";

interface ChatWindowProps {
  currentUid: string;
  otherUser: UserProfile;
  messages: ChatMessage[];
  onSend: (text: string) => Promise<void>;
}

export default function ChatWindow({ currentUid, otherUser, messages, onSend }: ChatWindowProps) {

  const [draft, setDraft] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, otherUser.uid]);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || isSending) return;

    setIsSending(true);
    setDraft("");
    try {
      await onSend(text);
    } catch (e: any) {
      console.error(`Firebase error: ${String(e.message) || String(e)}`);
      // Put the message back so the user doesn't lose it
      setDraft(text);
    } finally {
      setIsSending(false);
    }
  };

  const formatTime = (msg: ChatMessage) => {
    const date = msg.createdAt?.toDate?.();
    if (!date) return "";
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="h-full w-full flex flex-col bg-neutral-900">

      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-red-900/60 bg-neutral-950">
        <Avatar user={otherUser} />
        <div className="min-w-0">
          <p className={`font-semibold truncate ${otherUser.deleted ? "text-neutral-500 italic" : "text-white"}`}>
            {otherUser.deleted ? "Deleted account" : fullName(otherUser)}
          </p>
          <p className="text-neutral-500 text-xs truncate">
            {otherUser.deleted ? "This person deleted their account" : otherUser.email}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-2">
        {messages.length === 0 && (
          <p className="text-center text-neutral-500 text-sm mt-6">
            No messages yet. Send the first one to {otherUser.firstName}.
          </p>
        )}

        {messages.map((msg) => {
          const isMine = msg.senderId === currentUid;
          return (
            <div
              key={msg.id}
              className={`flex ${isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`
                  max-w-[75%] sm:max-w-[60%] px-4 py-2 rounded-2xl
                  ${isMine
                    ? "bg-red-600 text-white rounded-br-sm"
                    : "bg-neutral-800 text-neutral-100 rounded-bl-sm"}
                `}
              >
                <p className="whitespace-pre-wrap wrap-break-words">{msg.text}</p>
                <p className={`text-[10px] mt-1 ${isMine ? "text-red-100/70" : "text-neutral-400"}`}>
                  {formatTime(msg)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      {otherUser.deleted ? (
        <div className="px-4 py-3 border-t border-red-900/60 bg-neutral-950 text-center text-neutral-500 text-sm">
          You can't send new messages — this account no longer exists.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3 border-t border-red-900/60 bg-neutral-950"
        >
          <input
            className="
              flex-1 bg-red-950/40 rounded-full px-4 py-2 text-white
              border border-red-900/60 outline-none
              focus:ring-2 focus:ring-red-600 focus:bg-red-950/70
              placeholder:text-neutral-500
            "
            type="text"
            placeholder="Type a message..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button
            type="submit"
            disabled={!draft.trim() || isSending}
            className="
              cursor-pointer shrink-0 px-5 py-2 rounded-full
              bg-red-600 hover:bg-red-500 text-white font-semibold
              transition duration-300
              disabled:cursor-not-allowed disabled:bg-red-800/80 disabled:text-neutral-400
            "
          >
            Send
          </button>
        </form>
      )}

    </div>
  );
}
