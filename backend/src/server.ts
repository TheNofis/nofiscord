import dotenv from "dotenv";
dotenv.config();

import http from "http";
import { Server } from "socket.io";
import { createApp } from "./app";
import { setupSocket } from "./socket";
import { logger } from "./shared/logger";

const app = createApp();
const server = http.createServer(app);

const corsOrigin = process.env.CORS_ORIGIN || "*";
const corsOrigins = corsOrigin === "*" ? "*" : corsOrigin.split(",").map((origin) => origin.trim());

const io = new Server(server, {
  cors: {
    origin: corsOrigins,
    methods: ["GET", "POST"],
  },
});

setupSocket(io);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  logger.info(`🚀 Сервер запущен на порту ${PORT}`);
});
