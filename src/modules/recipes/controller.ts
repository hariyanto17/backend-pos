import { Response, NextFunction } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createOrUpdateRecipeService,
  getRecipeDetailService,
  deleteRecipeService,
} from "./service";
import { BusinessRequest, RecipeRequest } from "./interface";

export const getRecipeDetail = async (
  req: BusinessRequest,
  res: Response,
  next: NextFunction
) => {
  const recipe = await getRecipeDetailService(
    req.prisma,
    req.params.productId,
    req.user.companyId
  );

  if (recipe instanceof AppError) return next(recipe);

  responseHandler.ok(res, recipe);
};

export const createOrUpdateRecipe = async (
  req: RecipeRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await createOrUpdateRecipeService(
    req.prisma,
    req.params.productId,
    req.user.companyId,
    req.body.items
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, result, "Resep berhasil disimpan");
};

export const deleteRecipe = async (
  req: BusinessRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await deleteRecipeService(
    req.prisma,
    req.params.productId,
    req.user.companyId
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, null, "Resep berhasil dihapus");
};
