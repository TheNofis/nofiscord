import { Server } from "socket.io";
import { AuthSocket } from "../../socket.types";
import { PresenceEvents } from "./presence.events";
import { PresenceService } from "./presence.service";
import { UserStatus } from "@prisma/client";
import { logger } from "../../../shared/logger";

export class PresenceGateway {
  private service = new PresenceService();

  async onConnection(socket: AuthSocket, io: Server): Promise<void> {
    if (socket.userId) {
      try {
        await this.service.setOnline(socket.userId);
        io.emit(PresenceEvents.USER_STATUS_CHANGED, {
          userId: socket.userId,
          status: "ONLINE",
        });
        logger.debug(`Статус пользователя ${socket.userId} установлен в ONLINE`);
      } catch (err) {
        logger.error("Ошибка обновления статуса при подключении:", err);
      }
    }
  }

  setup(socket: AuthSocket, io: Server): void {
    socket.on(PresenceEvents.UPDATE_STATUS, async ({ status }: { status: UserStatus | undefined | null }) => {
      if (!status || !socket.userId) return;

      try {
        await this.service.updateStatus(socket.userId, status);
        io.emit(PresenceEvents.USER_STATUS_CHANGED, {
          userId: socket.userId,
          status,
        });
        logger.debug(`Статус пользователя ${socket.userId} обновлен на ${status}`);
      } catch (err) {
        logger.error("Ошибка обновления статуса:", err);
        socket.emit(PresenceEvents.ERROR, { message: "Ошибка обновления статуса" });
      }
    });
  }

  async onDisconnect(socket: AuthSocket, io: Server): Promise<void> {
    if (socket.userId) {
      try {
        await this.service.setOffline(socket.userId);
        io.emit(PresenceEvents.USER_STATUS_CHANGED, {
          userId: socket.userId,
          status: "OFFLINE",
        });
        logger.debug(`Статус пользователя ${socket.userId} установлен в OFFLINE`);
      } catch (err) {
        logger.error("Ошибка обновления статуса при отключении:", err);
      }
    }
  }
}

