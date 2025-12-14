import { Server, Socket } from "socket.io";
import { AuthSocket } from "../../socket.types";
import { ChatEvents } from "./chat.events";
import { ChatSocketService } from "./chat.service";
import { logger } from "../../../shared/logger";

export class ChatGateway {
  private service = new ChatSocketService();

  setup(socket: AuthSocket, io: Server): void {
    socket.on(ChatEvents.SEND_MESSAGE, async (dto) => {
      if (!socket.userId) {
        logger.warn("Попытка отправить сообщение без авторизации");
        socket.emit(ChatEvents.ERROR, { message: "Не авторизован" });
        return;
      }

      try {
        const message = await this.service.sendMessage(socket.userId, dto);
        io.to(`user_${socket.userId}`).emit(ChatEvents.NEW_MESSAGE, message);
        io.to(`user_${dto.receiverId}`).emit(ChatEvents.NEW_MESSAGE, message);
        logger.debug(`Сообщение отправлено через WebSocket: ${message.id} от ${socket.userId} к ${dto.receiverId}`);
      } catch (err) {
        logger.error("Ошибка отправки сообщения через WebSocket:", err);
        const errorMessage = err instanceof Error ? err.message : "Ошибка отправки сообщения";
        socket.emit(ChatEvents.ERROR, { message: errorMessage });
      }
    });

    socket.on(ChatEvents.TYPING, ({ receiverId }: { receiverId: number | undefined | null }) => {
      if (!receiverId || !socket.userId) return;
      io.to(`user_${receiverId}`).emit(ChatEvents.TYPING, { from: socket.userId });
      logger.debug(`Пользователь ${socket.userId} печатает для ${receiverId}`);
    });

    socket.on(ChatEvents.STOP_TYPING, ({ receiverId }: { receiverId: number | undefined | null }) => {
      if (!receiverId || !socket.userId) return;
      io.to(`user_${receiverId}`).emit(ChatEvents.STOP_TYPING, { from: socket.userId });
      logger.debug(`Пользователь ${socket.userId} перестал печатать для ${receiverId}`);
    });
  }
}

