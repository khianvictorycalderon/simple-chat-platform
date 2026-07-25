import type { Timestamp } from "firebase/firestore";

export interface UserProfile {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt?: Timestamp;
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
