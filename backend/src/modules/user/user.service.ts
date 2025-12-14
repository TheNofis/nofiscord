import { UserRepository } from "./user.repository";
import { UserStatus } from "@prisma/client";
import type { UpdateStatusDto, UserStatusResponse } from "./user.types";

export class UserService {
  private repository = new UserRepository();

  async getStatus(userId: number): Promise<UserStatusResponse> {
    const user = await this.repository.findById(userId);
    if (!user) {
      throw new Error("Пользователь не найден");
    }
    return user;
  }

  async updateStatus(userId: number, data: UpdateStatusDto): Promise<UserStatusResponse> {
    return this.repository.updateStatus(userId, data.status);
  }

  async getUserStatuses(userIds: number[]): Promise<Map<number, UserStatus>> {
    const users = await this.repository.findByIds(userIds);
    return new Map(users.map((u) => [u.id, u.status]));
  }
}

