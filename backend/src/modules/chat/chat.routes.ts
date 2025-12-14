import express from "express";
import authMiddleware from "../../middlewares/authMiddleware";
import { ChatController } from "./chat.controller";

const router = express.Router();
const controller = new ChatController();

router.get("/conversations", authMiddleware, controller.getConversations);
router.get("/:userId", authMiddleware, controller.getConversation);
router.post("/", authMiddleware, controller.sendMessage);

export default router;

