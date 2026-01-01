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

export interface IngredientDTO {
  name: string;
  unit: string;
}

export interface CreateIngredientRequest extends BusinessRequest {
  body: IngredientDTO;
}

export interface UpdateIngredientRequest extends BusinessRequest {
  body: IngredientDTO;
}
