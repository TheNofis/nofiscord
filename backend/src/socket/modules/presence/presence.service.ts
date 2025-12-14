import { UserService } from "../../../modules/user/user.service";
import { UserStatus } from "@prisma/client";

export class PresenceService {
  private userService = new UserService();

  async setOnline(userId: number): Promise<UserStatus> {
    const result = await this.userService.updateStatus(userId, { status: "ONLINE" });
    return result.status;
  }

  async setOffline(userId: number): Promise<UserStatus> {
    const result = await this.userService.updateStatus(userId, { status: "OFFLINE" });
    return result.status;
  }

  async updateStatus(userId: number, status: UserStatus): Promise<UserStatus> {
    const result = await this.userService.updateStatus(userId, { status });
    return result.status;
  }
}

