import { Response, NextFunction } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createIngredientService,
  getIngredientListService,
  updateIngredientService,
  deleteIngredientService,
} from "./service";
import {
  BusinessRequest,
  CreateIngredientRequest,
  UpdateIngredientRequest,
} from "./interface";

export const createIngredient = async (
  req: CreateIngredientRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await createIngredientService(
    req.prisma,
    req.user.companyId,
    req.body
  );

  if (result instanceof AppError) return next(result);

  responseHandler.created(res, result, "Bahan baku berhasil dibuat");
};

export const getIngredientList = async (
  req: BusinessRequest,
  res: Response
) => {
  const ingredients = await getIngredientListService(
    req.prisma,
    req.user.companyId
  );

  responseHandler.ok(res, ingredients);
};

export const updateIngredient = async (
  req: UpdateIngredientRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await updateIngredientService(
    req.prisma,
    req.params.ingredientId,
    req.user.companyId,
    req.body
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, result, "Bahan baku berhasil diperbarui");
};

export const deleteIngredient = async (
  req: BusinessRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await deleteIngredientService(
    req.prisma,
    req.params.ingredientId,
    req.user.companyId
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, null, "Bahan baku berhasil dihapus");
};
