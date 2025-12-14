import { messageApi } from "../services/api";
import { emitSendMessage } from "../services/socket";
import type { Message } from "../types";
import { getSocket } from "../services/socket";

export class MessageManager {
  private currentUserId: number;
  private currentUserName: string;

  constructor(currentUserId: number, currentUserName: string) {
    this.currentUserId = currentUserId;
    this.currentUserName = currentUserName;
  }

  async sendMessage(
    receiverId: number,
    text: string,
    replyToId?: number | null,
  ): Promise<Message> {
    const socket = getSocket();
    if (socket?.connected) {
      emitSendMessage({ receiverId, text, replyToId });
      return {
        id: Date.now(),
        text,
        createdAt: new Date(),
        senderId: this.currentUserId,
        receiverId,
        replyToId: replyToId || null,
        sender: { id: this.currentUserId, username: this.currentUserName },
        receiver: { id: receiverId, username: "" },
      };
    } else {
      const created = await messageApi.sendMessage({
        receiverId,
        text,
        replyToId,
      });
      return {
        ...created,
        sender: { id: this.currentUserId, username: this.currentUserName },
        receiver: { id: receiverId, username: "" },
      };
    }
  }

  async getConversation(
    userId: number,
    limit?: number,
    beforeId?: number,
  ): Promise<{
    withUser: { id: number; username: string; status: string };
    messages: Message[];
    hasMore: boolean;
    oldestMessageId: number | null;
  }> {
    return await messageApi.getConversation(userId, limit, beforeId);
  }
}

