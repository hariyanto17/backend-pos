import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { JWTPayload } from "../../utils";

export interface BusinessUserPayload {
  id: string;
  companyId: string;
  outletId: string;
  role: string;
}

export interface BusinessRequest extends Request {
  prisma: PrismaClient;
  user: JWTPayload;
}

export interface CreateOutletDTO {
  name: string;
  code: string;
  address?: string;
  phone?: string;
  timezone?: string;
  currency?: string;
}

export interface UpdateOutletDTO {
  name?: string;
  address?: string;
  phone?: string;
  status?: "ACTIVE" | "INACTIVE" | "SUSPENDED";
}

export interface CreateOutletRequest extends BusinessRequest {
  body: CreateOutletDTO;
}

export interface UpdateOutletRequest extends BusinessRequest {
  body: UpdateOutletDTO;
}
