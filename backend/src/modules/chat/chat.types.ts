import { UserStatus } from "@prisma/client";

export interface SendMessageDto {
  receiverId: number;
  text: string;
  replyToId?: number | null;
}

export interface MessageResponse {
  id: number;
  text: string;
  createdAt: Date;
  senderId: number;
  receiverId: number;
  replyToId: number | null;
  sender: {
    id: number;
    username: string;
  };
  receiver: {
    id: number;
    username: string;
  };
  replyTo: {
    id: number;
    text: string;
    sender: {
      id: number;
      username: string;
    };
  } | null;
}

export interface ConversationResponse {
  withUser: {
    id: number;
    username: string;
    status: UserStatus;
  };
  messages: MessageResponse[];
  hasMore: boolean;
  oldestMessageId: number | null;
}

export interface ConversationItem {
  user: {
    id: number;
    username: string;
    status: UserStatus;
  };
  lastMessage: {
    id: number;
    text: string;
    createdAt: Date;
    senderId: number;
    receiverId: number;
  };
}

