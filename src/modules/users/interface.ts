import { User } from "@prisma/client";
import { Request } from "express";

export interface RegisterRequest extends Request {
  body: Pick<User, "email" | "password" | "name" | "role">;
}

export interface UpdateUserStatus extends Request {
  body: Pick<User, "isActive">;
}

export interface UpdateUserRole extends Request {
  body: Pick<User, "role">;
}
