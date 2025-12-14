import { emitTyping, emitStopTyping } from "../services/socket";

export class TypingManager {
  private typingUsers: Set<number> = new Set();
  private stopTypingTimer: number | undefined;

  notifyTyping(receiverId: number): void {
    emitTyping(receiverId);
    if (this.stopTypingTimer) {
      window.clearTimeout(this.stopTypingTimer);
    }
    this.stopTypingTimer = window.setTimeout(() => {
      emitStopTyping(receiverId);
    }, 1500);
  }

  notifyStopTyping(receiverId: number): void {
    emitStopTyping(receiverId);
    if (this.stopTypingTimer) {
      window.clearTimeout(this.stopTypingTimer);
      this.stopTypingTimer = undefined;
    }
  }

  addTypingUser(userId: number): void {
    this.typingUsers.add(userId);
  }

  removeTypingUser(userId: number): void {
    this.typingUsers.delete(userId);
  }

  isUserTyping(userId: number): boolean {
    return this.typingUsers.has(userId);
  }

  clear(): void {
    this.typingUsers.clear();
    if (this.stopTypingTimer) {
      window.clearTimeout(this.stopTypingTimer);
      this.stopTypingTimer = undefined;
    }
  }
}

