import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest, JwtPayload } from "../shared/types";
import { logger } from "../shared/logger";

const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  if (!token) {
    logger.warn(`Попытка доступа без токена: ${req.method} ${req.path}`);
    res.status(401).json({ error: "Токен отсутствует" });
    return;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    req.userId = decoded.userId;
    logger.debug(`Авторизован пользователь: ${decoded.userId} для ${req.method} ${req.path}`);
    next();
  } catch (error) {
    logger.warn(`Невалидный токен для ${req.method} ${req.path}:`, error);
    res.status(401).json({ error: "Невалидный токен" });
  }
};

export default authMiddleware;
