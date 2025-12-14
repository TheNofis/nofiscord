import { Response } from "express";
import { UserService } from "./user.service";
import { updateStatusSchema } from "./user.validators";
import { AuthRequest } from "../../shared/types";
import type { UpdateStatusDto } from "./user.types";
import { logger } from "../../shared/logger";

export class UserController {
  private service = new UserService();

  getStatus = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const result = await this.service.getStatus(req.userId!);
      logger.debug(`Получен статус пользователя: ${req.userId}, статус: ${result.status}`);
      res.json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ошибка сервера";
      logger.error("Ошибка получения статуса:", err);
      res.status(err instanceof Error && message.includes("не найден") ? 404 : 500).json({ error: message });
    }
  };

  updateStatus = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { error } = updateStatusSchema.validate(req.body);
      if (error) {
        logger.warn("Ошибка валидации при обновлении статуса:", error.details[0].message);
        res.status(400).json({ error: error.details[0].message });
        return;
      }

      const result = await this.service.updateStatus(req.userId!, req.body as UpdateStatusDto);
      logger.info(`Статус пользователя обновлен: ${req.userId}, новый статус: ${result.status}`);
      res.json(result);
    } catch (err) {
      logger.error("Ошибка обновления статуса:", err);
      const message = err instanceof Error ? err.message : "Ошибка сервера";
      res.status(500).json({ error: message });
    }
  };
}

