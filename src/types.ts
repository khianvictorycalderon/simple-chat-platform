import type { Timestamp } from "firebase/firestore";

export interface UserProfile {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt?: Timestamp;
  // Not a real Firestore field — set client-side when a chat references
  // a uid whose `users` document no longer exists (account was deleted).
  deleted?: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt?: Timestamp;
}

export interface ChatSummary {
  id: string;
  participants: string[];
  lastMessage?: string;
  lastMessageAt?: Timestamp;
}
