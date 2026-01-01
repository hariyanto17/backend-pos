import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { envConfig } from "../../config";
import { JWTPayload } from "../../utils";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    const response = {
      code: "UNAUTHORIZED",
      message: "Akses ditolak. Token tidak ditemukan.",
    };
    return res.status(401).json(response);
  }

  try {
    const decoded = jwt.verify(token, envConfig.jwt.accessToken) as JWTPayload;

    req.user = decoded as JWTPayload;
  } catch (error) {
    const response = { code: "FORBIDDEN", message: "Token tidak valid." };
    return res.status(403).json(response);
  }

  next();
};
