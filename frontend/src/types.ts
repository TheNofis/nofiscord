export interface AuthState {
  token: string | null;
  userId: number | null;
  username: string | null;
  isAuthenticated: boolean;
  setAuth: (payload: { token: string; userId: number; username: string }) => void;
  logout: () => void;
  checkAuth: () => void;
}

export type UserStatus = "ONLINE" | "AWAY" | "DND" | "OFFLINE";

export interface Conversation {
  user: {
    id: number;
    username: string;
    status: UserStatus;
  };
  lastMessage: {
    id: number;
    text: string;
    createdAt: string | Date;
    senderId: number;
    receiverId: number;
  };
}

export interface Message {
  id: number;
  text: string;
  createdAt: string | Date;
  senderId: number;
  receiverId: number;
  replyToId?: number | null;
  sender?: {
    id: number;
    username: string;
  };
  receiver?: {
    id: number;
    username: string;
  };
  replyTo?: {
    id: number;
    text: string;
    sender?: {
      id: number;
      username: string;
    };
  };
}

export interface ConversationResponse {
  withUser: { id: number; username: string; status: UserStatus };
  messages: Message[];
}

