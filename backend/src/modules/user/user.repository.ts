import prisma from "../../config/database";
import { UserStatus } from "@prisma/client";

export class UserRepository {
  async findById(id: number) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, username: true, status: true },
    });
  }

  async updateStatus(userId: number, status: UserStatus) {
    return prisma.user.update({
      where: { id: userId },
      data: { status },
      select: { id: true, username: true, status: true },
    });
  }

  async findByIds(ids: number[]) {
    return prisma.user.findMany({
      where: { id: { in: ids } },
      select: { id: true, status: true },
    });
  }
}

