import { ProductCategory } from "../../generated/prisma";
import { prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";
import { UpdateCategory } from "./interface";

const createCategory = async (
  companyId: string,
  categoryData: ProductCategory
) => {
  const category = await prisma.productCategory.create({
    data: {
      name: categoryData.name,
      companyId,
    },
  });
  return category;
};

const getCategorys = async (companyId: string) => {
  console.log("companyId", companyId);
  const category = await prisma.productCategory.findMany({
    where: {
      companyId,
      deletedAt: null,
    },
  });
  return category;
};

const getCategoryById = async (companyId: string, categoryId: string) => {
  const category = await prisma.productCategory.findFirst({
    where: {
      id: categoryId,
      companyId,
      deletedAt: null,
    },
  });

  if (!category) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Category not found");
  }

  return category;
};

const updateCategory = async (
  companyId: string,
  categoryId: string,
  categoryData: UpdateCategory
) => {
  const category = await prisma.productCategory.update({
    where: {
      id: categoryId,
      companyId,
    },
    data: categoryData,
  });
  return category;
};

const deleteCategory = async (companyId: string, productId: string) => {
  const category = await prisma.productCategory.update({
    where: {
      id: productId,
      companyId,
    },
    data: {
      deletedAt: new Date(),
    },
  });
  return category;
};

export const CategoryService = {
  createCategory,
  getCategorys,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
