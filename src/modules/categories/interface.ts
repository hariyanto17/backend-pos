import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { JWTPayload } from "../../utils";

export interface BusinessUserPayload {
  id: string;
  role: string;
  companyId: string;
}

export interface BusinessRequest extends Request {
  prisma: PrismaClient;
  user: JWTPayload;
}

export interface CreateCategoryDTO {
  name: string;
}

export interface CreateCategoryRequest extends BusinessRequest {
  body: CreateCategoryDTO;
}

export interface UpdateCategoryRequest extends BusinessRequest {
  body: CreateCategoryDTO;
}
