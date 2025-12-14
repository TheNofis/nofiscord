import prisma from "../../config/database";
import type { RegisterDto } from "./auth.types";

export class AuthRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  async create(data: RegisterDto & { password: string }) {
    return prisma.user.create({
      data: {
        email: data.email,
        password: data.password,
        username: data.username,
      },
    });
  }
}

