import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import chatRoutes from "./modules/chat/chat.routes";
import userRoutes from "./modules/user/user.routes";

export function createApp(): express.Application {
  const app = express();

  const corsOrigin = process.env.CORS_ORIGIN || "*";
  const corsOrigins = corsOrigin === "*" ? "*" : corsOrigin.split(",").map((origin) => origin.trim());

  app.use(
    cors({
      origin: corsOrigins,
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true,
    }),
  );

  app.use(express.json());

  app.use("/api/auth", authRoutes);
  app.use("/api/messages", chatRoutes);
  app.use("/api/user", userRoutes);

  app.get("/health", (req, res) => {
    res.json({ status: "OK", timestamp: new Date().toISOString() });
  });

  return app;
}

