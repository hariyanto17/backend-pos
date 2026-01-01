import { NextFunction, Request, Response } from "express";
import { AppError, ERROR_CODE, responseHandler } from "../../utils";
import { LoginRequest } from "./interface";
import {
  loginBusiness,
  loginGlobal,
  logoutUser,
  refreshAccessTokenHybrid,
} from "./service";

export const login = async (
  request: LoginRequest,
  response: Response,
  next: NextFunction
) => {
  const { email, password, companyCode } = request.body;

  // 1️⃣ coba login sebagai GLOBAL USER
  const globalResult = await loginGlobal(email, password);
  if (globalResult && !(globalResult instanceof AppError)) {
    return responseHandler.ok(response, globalResult, "Login global berhasil");
  }

  // 2️⃣ kalau bukan global → BUSINESS LOGIN
  if (!companyCode) {
    return next(
      new AppError(
        ERROR_CODE.BAD_REQUEST.code,
        "companyCode wajib untuk business user"
      )
    );
  }

  const businessResult = await loginBusiness(email, password, companyCode);
  if (businessResult instanceof AppError) {
    return next(businessResult);
  }
};

export const refreshToken = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const resault = await refreshAccessTokenHybrid(request.body.refreshToken);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault);
};

export const logout = async (request: Request, response: Response) => {
  await logoutUser(request.body.refreshToken);
  responseHandler.ok(response, null, "Logout berhasil");
};
