import { NextFunction, Request, Response } from "express";
import { writeFileSync } from "fs";
import path from "path";
import { AppError, ERROR_CODE } from "../../utils";

const ekxtensionType = (contentType: string) => {
  if (contentType === "image/png") return ".png";
  if (contentType === "image/webp") return ".webp";
  return ".jpg";
};

export const saveImage = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  if (request.body.image === undefined) {
    return next();
  }

  let fileName: string | undefined;

  const image = request.body.image as string;
  const matches = image.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);

  if (!matches || matches.length > 3) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "format base64 tidak valid"
    );
  }

  const contenType = matches[1];
  const base64Data = matches[2];
  const ekstensi = ekxtensionType(contenType);
  const buffer = Buffer.from(base64Data, "base64");
  const directory = path.join("public", "images", "products");
  fileName = Date.now() + ekstensi;
  const filePath = path.join(directory, fileName);
  writeFileSync(filePath, buffer, { encoding: "base64" });
  request.body.image = `/images/products/${fileName}`;
  return next();
};
