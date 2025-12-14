import jwt from "jsonwebtoken";
import { Server } from "socket.io";
import { AuthSocket } from "../socket.types";
import { JwtPayload } from "../../shared/types";
import { logger } from "../../shared/logger";

export const setupAuthMiddleware = (io: Server): void => {
  io.use((socket: AuthSocket, next) => {
    const token = socket.handshake.auth.token as string;

    if (!token) {
      logger.warn("Попытка подключения WebSocket без токена");
      return next(new Error("Не авторизован"));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
      socket.userId = decoded.userId;
      logger.debug(`WebSocket авторизован: ${decoded.userId}`);
      next();
    } catch (err) {
      logger.warn("Невалидный токен при подключении WebSocket:", err);
      next(new Error("Невалидный токен"));
    }
  });
};

