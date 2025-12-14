import prisma from "../../config/database";
import type { SendMessageDto } from "./chat.types";

export class ChatRepository {
  async findUserById(id: number) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, username: true, status: true },
    });
  }

  async findMessageById(id: number) {
    return prisma.message.findUnique({ where: { id } });
  }

  async createMessage(data: {
    senderId: number;
    receiverId: number;
    text: string;
    replyToId?: number | null;
  }) {
    return prisma.message.create({
      data: {
        text: data.text.trim(),
        senderId: data.senderId,
        receiverId: data.receiverId,
        replyToId: data.replyToId || null,
      },
      include: {
        sender: { select: { id: true, username: true } },
        receiver: { select: { id: true, username: true } },
        replyTo: {
          include: {
            sender: { select: { id: true, username: true } },
          },
        },
      },
    });
  }

  async findMessages(params: {
    userId: number;
    targetId: number;
    limit: number;
    beforeId?: number;
  }) {
    const where: any = {
      OR: [
        { senderId: params.userId, receiverId: params.targetId },
        { senderId: params.targetId, receiverId: params.userId },
      ],
    };

    if (params.beforeId) {
      where.id = { lt: params.beforeId };
    }

    return prisma.message.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: params.limit,
      include: {
        sender: { select: { id: true, username: true } },
        receiver: { select: { id: true, username: true } },
        replyTo: {
          include: {
            sender: { select: { id: true, username: true } },
          },
        },
      },
    });
  }

  async countMessages(userId: number, targetId: number, beforeId?: number) {
    const where: any = {
      OR: [
        { senderId: userId, receiverId: targetId },
        { senderId: targetId, receiverId: userId },
      ],
    };

    if (beforeId) {
      where.id = { lt: beforeId };
    }

    return prisma.message.count({ where });
  }

  async findRecentMessages(userId: number, limit: number = 200) {
    return prisma.message.findMany({
      where: {
        OR: [{ senderId: userId }, { receiverId: userId }],
      },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: {
        sender: { select: { id: true, username: true } },
        receiver: { select: { id: true, username: true } },
      },
    });
  }
}

