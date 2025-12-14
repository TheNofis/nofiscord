import { ChatService } from "../../../modules/chat/chat.service";
import type { SendMessageDto } from "../../../modules/chat/chat.types";

export class ChatSocketService {
  private chatService = new ChatService();

  async sendMessage(userId: number, dto: { receiverId: number; text: string; replyToId?: number | null }) {
    if (!dto.text || dto.text.trim().length === 0) {
      throw new Error("Текст сообщения не может быть пустым");
    }

    if (dto.text.length > 1000) {
      throw new Error("Сообщение не может быть длиннее 1000 символов");
    }

    if (!dto.receiverId || dto.receiverId === userId) {
      throw new Error("Некорректный получатель");
    }

    return this.chatService.sendMessage(userId, {
      receiverId: dto.receiverId,
      text: dto.text,
      replyToId: dto.replyToId,
    });
  }
}

