import { Response } from "express";
import { ChatService } from "./chat.service";
import { sendMessageSchema } from "./chat.validators";
import { AuthRequest } from "../../shared/types";
import type { SendMessageDto } from "./chat.types";
import { logger } from "../../shared/logger";

export class ChatController {
  private service = new ChatService();

  sendMessage = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { error } = sendMessageSchema.validate(req.body);
      if (error) {
        logger.warn("Ошибка валидации при отправке сообщения:", error.details[0].message);
        res.status(400).json({ error: error.details[0].message });
        return;
      }

      const result = await this.service.sendMessage(req.userId!, req.body as SendMessageDto);
      logger.debug(`Сообщение отправлено: ${result.id} от ${req.userId} к ${req.body.receiverId}`);
      res.status(201).json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ошибка сервера";
      const status =
        err instanceof Error &&
        (message.includes("не найден") || message.includes("Нельзя") || message.includes("самому себе"))
          ? 400
          : 500;
      logger.error("Ошибка отправки сообщения:", err);
      res.status(status).json({ error: message });
    }
  };

  getConversation = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const targetId = parseInt(req.params.userId, 10);
      if (Number.isNaN(targetId)) {
        logger.warn(`Некорректный идентификатор пользователя: ${req.params.userId}`);
        res.status(400).json({ error: "Некорректный идентификатор пользователя" });
        return;
      }

      const limit = parseInt(req.query.limit as string) || 50;
      const beforeId = req.query.beforeId ? parseInt(req.query.beforeId as string) : undefined;

      const result = await this.service.getConversation(req.userId!, targetId, limit, beforeId);
      logger.debug(`Получен диалог: ${req.userId} <-> ${targetId}, сообщений: ${result.messages.length}`);
      res.json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ошибка сервера";
      const status = err instanceof Error && message.includes("не найден") ? 404 : 500;
      logger.error("Ошибка получения диалога:", err);
      res.status(status).json({ error: message });
    }
  };

  getConversations = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const result = await this.service.getConversations(req.userId!);
      logger.debug(`Получен список диалогов для пользователя: ${req.userId}, диалогов: ${result.length}`);
      res.json(result);
    } catch (err) {
      logger.error("Ошибка получения списка диалогов:", err);
      const message = err instanceof Error ? err.message : "Ошибка сервера";
      res.status(500).json({ error: message });
    }
  };
}

