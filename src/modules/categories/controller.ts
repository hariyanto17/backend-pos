import { Response, NextFunction } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createCategoryService,
  getCategoryListService,
  updateCategoryService,
  deleteCategoryService,
} from "./service";
import {
  BusinessRequest,
  CreateCategoryRequest,
  UpdateCategoryRequest,
} from "./interface";

export const createCategory = async (
  req: CreateCategoryRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await createCategoryService(
    req.prisma,
    req.user.companyId,
    req.body
  );

  if (result instanceof AppError) return next(result);

  responseHandler.created(res, result, "Kategori berhasil dibuat");
};

export const getCategoryList = async (req: BusinessRequest, res: Response) => {
  const categories = await getCategoryListService(
    req.prisma,
    req.user.companyId
  );

  responseHandler.ok(res, categories);
};

export const updateCategory = async (
  req: UpdateCategoryRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await updateCategoryService(
    req.prisma,
    req.params.categoryId,
    req.user.companyId,
    req.body
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, result, "Kategori berhasil diperbarui");
};

export const deleteCategory = async (
  req: BusinessRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await deleteCategoryService(
    req.prisma,
    req.params.categoryId,
    req.user.companyId
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, null, "Kategori berhasil dihapus");
};
