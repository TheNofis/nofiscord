import { Request } from "express";

export interface AuthRequest extends Request {
  userId?: number;
}

export interface RegisterDto {
  email: string;
  password: string;
  username: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface SendMessageDto {
  receiverId: number;
  text: string;
}

export interface JwtPayload {
  userId: number;
}

export interface SocketData {
  userId: number;
}
