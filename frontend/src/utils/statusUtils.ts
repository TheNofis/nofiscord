import type { UserStatus } from "../types";

export const STATUS_EMOJI: Record<UserStatus, string> = {
  ONLINE: "🟢",
  AWAY: "🟡",
  DND: "🔴",
  OFFLINE: "⚫",
};

export const STATUS_TEXT: Record<UserStatus, string> = {
  ONLINE: "В сети",
  AWAY: "Отошел",
  DND: "Не беспокоить",
  OFFLINE: "Офлайн",
};

export function getStatusEmoji(status: UserStatus): string {
  return STATUS_EMOJI[status] || "⚫";
}

export function getStatusText(status: UserStatus): string {
  return STATUS_TEXT[status] || "Офлайн";
}

