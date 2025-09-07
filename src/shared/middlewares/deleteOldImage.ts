import { NextFunction, Request, Response } from "express";
import { unlinkSync } from "fs";
import path from "path";
import { AppError, ERROR_CODE } from "../../utils";
import { prisma } from "../services/prismaService";

export const deleteOldImage = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  if (request.body.image === undefined) {
    return next();
  }

  if (request.baseUrl.split("/").pop() === "products") {
    const { productId } = request.params;
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return next(
        new AppError(ERROR_CODE.NOT_FOUND.code, "produk tidak ditemukan")
      );
    }

    if (!product.image) {
      return next();
    }

    const oldImage = product.image.split("/").pop();
    if (oldImage) {
      const directory = path.join("public", "images", "products");
      const filePath = path.join(directory, oldImage);
      unlinkSync(filePath);
    }
  }

  return next();
};
