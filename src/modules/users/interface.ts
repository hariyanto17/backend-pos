import { Request } from "express";
import { UserRole } from "../../generated/prisma";

interface User {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface RegisterRequest extends Request {
  body: User;
}
