import { User } from "@prisma/client";
import { Request } from "express";

export interface LoginRequest extends Request {
  body: Pick<User, "email" | "password"> & { companyCode: string };
}
