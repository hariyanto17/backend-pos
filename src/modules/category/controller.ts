import { NextFunction, Request, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import { CategoryService } from "./service";

export const createCategory = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await CategoryService.createCategory(companyId, request.body);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "berhasil membuat kategory");
};

export const getCategorys = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await CategoryService.getCategorys(companyId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil membuat kategory");
};

export const getCategoryById = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { categoryId } = request.params;
  const resault = await CategoryService.getCategoryById(companyId, categoryId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil mengambil data kategory");
};

export const updateCategory = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { categoryId } = request.params;
  const resault = await CategoryService.updateCategory(
    companyId,
    categoryId,
    request.body
  );
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil memperbarui data kategory");
};

export const deleteCategory = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { categoryId } = request.params;
  const resault = await CategoryService.deleteCategory(companyId, categoryId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil menghapus data kategory");
};
