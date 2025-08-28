import { NextFunction, Response, Request } from "express";
import { AppError, responseHandler } from "../../utils";
import { LoginRequest, RegisterRequest } from "./interface";
import { loginUser, me, refreshAccessToken, registerUser } from "./service";

export const register = async (
  request: RegisterRequest,
  response: Response,
  next: NextFunction
) => {
  const resault = await registerUser(request.body);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "Berhasil mendaftarkan user baru");
};

export const login = async (
  request: LoginRequest,
  response: Response,
  next: NextFunction
) => {
  const resault = await loginUser(request.body);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "Login berhasil");
};

export const refreshToken = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const resault = await refreshAccessToken(request.body.refreshToken);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault);
};

export const getMe = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const userId = request.user?.userId;
  const resault = await me(userId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan data user");
};
