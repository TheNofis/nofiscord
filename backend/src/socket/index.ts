import { Server } from "socket.io";
import { setupAuthMiddleware } from "./middlewares/auth.middleware";
import { ChatGateway } from "./modules/chat/chat.gateway";
import { PresenceGateway } from "./modules/presence/presence.gateway";
import { AuthSocket } from "./socket.types";
import { logger } from "../shared/logger";

export const setupSocket = (io: Server): void => {
  setupAuthMiddleware(io);

  const chatGateway = new ChatGateway();
  const presenceGateway = new PresenceGateway();

  io.on("connection", async (socket: AuthSocket) => {
    logger.info(`Пользователь подключен: ${socket.userId}`);

    socket.join(`user_${socket.userId}`);

    await presenceGateway.onConnection(socket, io);

    chatGateway.setup(socket, io);
    presenceGateway.setup(socket, io);

    socket.on("disconnect", async () => {
      logger.info(`Пользователь отключен: ${socket.userId}`);
      await presenceGateway.onDisconnect(socket, io);
    });
  });
};

