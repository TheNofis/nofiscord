import { messageApi } from "../services/api";
import type { Conversation, UserStatus } from "../types";

export class ConversationManager {
  private conversations: Conversation[] = [];
  private userStatuses: Map<number, UserStatus> = new Map();

  async loadConversations(): Promise<Conversation[]> {
    try {
      const data = await messageApi.getConversations();
      this.conversations = data.map((conv) => ({
        ...conv,
        user: {
          ...conv.user,
          status: (conv.user.status as UserStatus) || "OFFLINE",
        },
      }));
      this.conversations.forEach((conv) => {
        this.userStatuses.set(conv.user.id, conv.user.status);
      });
      return this.conversations;
    } catch (err) {
      console.error("Ошибка загрузки диалогов:", err);
      throw err;
    }
  }

  getConversations(): Conversation[] {
    return this.conversations;
  }

  updateUserStatus(userId: number, status: UserStatus): void {
    this.userStatuses.set(userId, status);
    const conv = this.conversations.find((c) => c.user.id === userId);
    if (conv) {
      conv.user.status = status;
    }
  }

  getUserStatus(userId: number): UserStatus {
    return this.userStatuses.get(userId) || "OFFLINE";
  }
}

