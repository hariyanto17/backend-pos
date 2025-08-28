import { NextFunction, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  deleteEmployee,
  getUsersInCompany,
  registerEmployee,
  updateUserRole,
} from "./service";
import { RegisterRequest } from "./interface";

export const register = async (
  request: RegisterRequest,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const body = request.body;
  const resault = await registerEmployee(body, companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(
    response,
    resault,
    "Berhasil mendaftarkan karyawan baru"
  );
};

export const employeList = async (
  request: RegisterRequest,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await getUsersInCompany(companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(
    response,
    resault,
    "Berhasil mendapatkan list karyawan baru"
  );
};

export const updateRole = async (
  request: RegisterRequest,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { userId } = request.params;
  const { role } = request.body;
  const resault = await updateUserRole({ companyId, role, userId });

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "Berhasil memperbarui role karyawan");
};

export const handleDeleteEmployee = async (
  request: RegisterRequest,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { userId } = request.params;
  const resault = await deleteEmployee({ companyId, userId });

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "Berhasil menghapus karyawan");
};
