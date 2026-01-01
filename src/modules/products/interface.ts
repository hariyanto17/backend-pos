import { Request } from "express";
import { PrismaClient } from "@prisma/client";
import { JWTPayload } from "../../utils";

export interface BusinessUserPayload {
  id: string;
  role: string;
  companyId: string;
  outletId: string;
}

export interface BusinessRequest extends Request {
  prisma: PrismaClient;
  user: JWTPayload;
}

export interface CreateProductDTO {
  name: string;
  price: number;
  categoryId: string;
  isFnb: boolean;
}

export interface UpdateProductDTO {
  name?: string;
  price?: number;
  categoryId?: string;
}

export interface CreateProductRequest extends BusinessRequest {
  body: CreateProductDTO;
}

export interface UpdateProductRequest extends BusinessRequest {
  body: UpdateProductDTO;
}
