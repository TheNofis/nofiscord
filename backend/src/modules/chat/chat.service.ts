import { ChatRepository } from "./chat.repository";
import { UserService } from "../user/user.service";
import type {
  SendMessageDto,
  MessageResponse,
  ConversationResponse,
  ConversationItem,
} from "./chat.types";

export class ChatService {
  private repository = new ChatRepository();
  private userService = new UserService();

  async sendMessage(userId: number, data: SendMessageDto): Promise<MessageResponse> {
    if (data.receiverId === userId) {
      throw new Error("Нельзя отправить сообщение самому себе");
    }

    const receiver = await this.repository.findUserById(data.receiverId);
    if (!receiver) {
      throw new Error("Получатель не найден");
    }

    if (data.replyToId) {
      const repliedMessage = await this.repository.findMessageById(data.replyToId);
      if (!repliedMessage) {
        throw new Error("Сообщение для ответа не найдено");
      }

      const isInConversation =
        (repliedMessage.senderId === userId && repliedMessage.receiverId === data.receiverId) ||
        (repliedMessage.senderId === data.receiverId && repliedMessage.receiverId === userId);

      if (!isInConversation) {
        throw new Error("Нельзя ответить на сообщение вне текущего диалога");
      }
    }

    return this.repository.createMessage({
      senderId: userId,
      receiverId: data.receiverId,
      text: data.text,
      replyToId: data.replyToId,
    }) as Promise<MessageResponse>;
  }

  async getConversation(
    userId: number,
    targetId: number,
    limit: number = 50,
    beforeId?: number,
  ): Promise<ConversationResponse> {
    const targetUser = await this.repository.findUserById(targetId);
    if (!targetUser) {
      throw new Error("Пользователь не найден");
    }

    const messages = await this.repository.findMessages({
      userId,
      targetId,
      limit,
      beforeId,
    });

    const sortedMessages = messages.reverse();

    const totalCount = await this.repository.countMessages(userId, targetId, beforeId);
    const hasMore = (beforeId ? totalCount - messages.length : totalCount) > messages.length;
    const oldestMessageId = sortedMessages.length > 0 ? sortedMessages[0].id : null;

    return {
      withUser: {
        id: targetUser.id,
        username: targetUser.username,
        status: targetUser.status || "OFFLINE",
      },
      messages: sortedMessages as MessageResponse[],
      hasMore,
      oldestMessageId,
    };
  }

  async getConversations(userId: number): Promise<ConversationItem[]> {
    const messages = await this.repository.findRecentMessages(userId, 200);

    const conversationsMap = new Map<number, ConversationItem>();
    const userIds = new Set<number>();

    for (const message of messages) {
      const isSender = message.senderId === userId;
      const counterpart = isSender ? message.receiver : message.sender;
      userIds.add(counterpart.id);
    }

    const statusMap = await this.userService.getUserStatuses(Array.from(userIds));

    for (const message of messages) {
      const isSender = message.senderId === userId;
      const counterpart = isSender ? message.receiver : message.sender;

      if (!conversationsMap.has(counterpart.id)) {
        conversationsMap.set(counterpart.id, {
          user: {
            id: counterpart.id,
            username: counterpart.username,
            status: statusMap.get(counterpart.id) || "OFFLINE",
          },
          lastMessage: {
            id: message.id,
            text: message.text,
            createdAt: message.createdAt,
            senderId: message.senderId,
            receiverId: message.receiverId,
          },
        });
      }
    }

    return Array.from(conversationsMap.values());
  }
}

