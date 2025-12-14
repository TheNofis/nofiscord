import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AuthRepository } from "./auth.repository";
import type { RegisterDto, LoginDto, AuthResponse } from "./auth.types";

export class AuthService {
  private repository = new AuthRepository();
  private readonly jwtSecret: string;
  private readonly jwtExpiresIn: string;
  private readonly bcryptRounds: number;

  constructor() {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }
    this.jwtSecret = secret;
    this.jwtExpiresIn = process.env.JWT_EXPIRES_IN || "24h";
    this.bcryptRounds = parseInt(process.env.BCRYPT_ROUNDS || "10", 10);
  }

  async register(data: RegisterDto): Promise<AuthResponse> {
    const existingUser = await this.repository.findByEmail(data.email);
    if (existingUser) {
      throw new Error("Email уже используется");
    }

    const hashedPassword = await bcrypt.hash(data.password, this.bcryptRounds);
    const user = await this.repository.create({
      ...data,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { userId: user.id },
      this.jwtSecret,
      { expiresIn: this.jwtExpiresIn } as jwt.SignOptions,
    );

    return {
      token,
      userId: user.id,
      username: user.username,
    };
  }

  async login(data: LoginDto): Promise<AuthResponse> {
    const user = await this.repository.findByEmail(data.email);
    if (!user) {
      throw new Error("Неверные данные");
    }

    const isValidPassword = await bcrypt.compare(data.password, user.password);
    if (!isValidPassword) {
      throw new Error("Неверные данные");
    }

    const token = jwt.sign(
      { userId: user.id },
      this.jwtSecret,
      { expiresIn: this.jwtExpiresIn } as jwt.SignOptions,
    );

    return {
      token,
      userId: user.id,
      username: user.username,
    };
  }
}

