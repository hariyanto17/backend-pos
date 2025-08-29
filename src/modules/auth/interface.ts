import { Request } from "express";
import { UserRole } from "../../generated/prisma";

interface User {
  name: string;
  email: string;
  password: string;
  companyName: string;
}

export interface RegisterRequest extends Request {
  body: User;
}

export interface LoginRequest extends Request {
  body: Pick<User, "email" | "password">;
}

interface companyPayload {
  companyId: string;
  role: UserRole;
  isPro: boolean;
  companyName: string;
}

export interface JWTPayload {
  multiCompany: boolean;
  userId: string;
  email: string;
  company: companyPayload | companyPayload[];
}
