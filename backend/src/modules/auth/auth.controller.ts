import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { registerSchema, loginSchema } from "./auth.validators";
import type { RegisterDto, LoginDto } from "./auth.types";
import { logger } from "../../shared/logger";

export class AuthController {
  private service = new AuthService();

  register = async (req: Request<{}, {}, RegisterDto>, res: Response): Promise<void> => {
    try {
      const { error } = registerSchema.validate(req.body);
      if (error) {
        logger.warn("Ошибка валидации при регистрации:", error.details[0].message);
        res.status(400).json({ error: error.details[0].message });
        return;
      }

      const result = await this.service.register(req.body);
      logger.info(`Пользователь зарегистрирован: ${result.userId}`);
      res.status(201).json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ошибка сервера";
      const status = err instanceof Error && message.includes("Email") ? 400 : 500;
      logger.error("Ошибка регистрации:", err);
      res.status(status).json({ error: message });
    }
  };

  login = async (req: Request<{}, {}, LoginDto>, res: Response): Promise<void> => {
    try {
      const { error } = loginSchema.validate(req.body);
      if (error) {
        logger.warn("Ошибка валидации при входе:", error.details[0].message);
        res.status(400).json({ error: error.details[0].message });
        return;
      }

      const result = await this.service.login(req.body);
      logger.info(`Пользователь вошел: ${result.userId}`);
      res.json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ошибка сервера";
      const status = err instanceof Error && message.includes("Неверные") ? 401 : 500;
      logger.warn("Ошибка входа:", message);
      res.status(status).json({ error: message });
    }
  };
}

