import { UserStatus } from "@prisma/client";

export interface UpdateStatusDto {
  status: UserStatus;
}

export interface UserStatusResponse {
  id: number;
  username: string;
  status: UserStatus;
}

