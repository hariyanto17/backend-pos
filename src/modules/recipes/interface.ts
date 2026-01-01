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

export interface RecipeItemDTO {
  ingredientId: string;
  quantity: number;
}

export interface RecipeRequest extends BusinessRequest {
  body: {
    items: RecipeItemDTO[];
  };
}
