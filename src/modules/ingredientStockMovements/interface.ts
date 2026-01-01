import { PrismaClient, StockMovementType } from "@prisma/client";
import { Request } from "express";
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

export interface StockMovementRequest extends BusinessRequest {
  body: {
    ingredientId: string;
    warehouseId: string;
    quantity: number;
    type: StockMovementType;
    reference?: string;
  };
}
