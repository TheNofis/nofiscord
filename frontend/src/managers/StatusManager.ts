import { userApi } from "../services/api";
import { emitUpdateStatus, getSocket } from "../services/socket";
import type { UserStatus } from "../types";

export class StatusManager {
  private currentStatus: UserStatus = "OFFLINE";

  async loadStatus(): Promise<UserStatus> {
    try {
      const userStatus = await userApi.getStatus();
      this.currentStatus = userStatus.status as UserStatus;
      return this.currentStatus;
    } catch (err) {
      console.error("Ошибка загрузки статуса:", err);
      return "OFFLINE";
    }
  }

  async updateStatus(status: UserStatus): Promise<void> {
    try {
      await userApi.updateStatus(status);
      this.currentStatus = status;
      const socket = getSocket();
      if (socket?.connected) {
        emitUpdateStatus(status);
      }
    } catch (err) {
      console.error("Ошибка обновления статуса:", err);
      throw err;
    }
  }

  getStatus(): UserStatus {
    return this.currentStatus;
  }
}

