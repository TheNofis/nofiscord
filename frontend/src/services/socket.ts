import { io, Socket } from "socket.io-client";
import { API_URL } from "./api";
import type { Message } from "../types";

let socket: Socket | null = null;

export function connectSocket(token: string): Socket {
  if (socket) return socket;

  socket = io(API_URL, {
    auth: { token },
  });

  return socket;
}

export function getSocket(): Socket | null {
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function onNewMessage(handler: (message: Message) => void): void {
  socket?.on("new_message", handler);
}

export function offNewMessage(handler: (message: Message) => void): void {
  socket?.off("new_message", handler);
}

export function emitSendMessage(payload: {
  receiverId: number;
  text: string;
  replyToId?: number | null;
}): void {
  socket?.emit("send_message", payload);
}

export function emitTyping(receiverId: number): void {
  socket?.emit("typing", { receiverId });
}

export function emitStopTyping(receiverId: number): void {
  socket?.emit("stop_typing", { receiverId });
}

export function onTyping(handler: (fromUserId: number) => void): void {
  socket?.on("typing", ({ from }: { from: number }) => handler(from));
}

export function onStopTyping(handler: (fromUserId: number) => void): void {
  socket?.on("stop_typing", ({ from }: { from: number }) => handler(from));
}

export function emitUpdateStatus(status: "ONLINE" | "AWAY" | "DND" | "OFFLINE"): void {
  socket?.emit("update_status", { status });
}

export function onUserStatusChanged(
  handler: (data: { userId: number; status: string }) => void,
): void {
  socket?.on("user_status_changed", handler);
}

