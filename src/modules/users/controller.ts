import { NextFunction, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createUserService,
  getUsers,
  updateUserRole,
  updateUserStatus,
} from "./service";
import { RegisterRequest, UpdateUserRole, UpdateUserStatus } from "./interface";

export const createUser = async (
  request: RegisterRequest,
  response: Response,
  next: NextFunction
) => {
  const { outletId, companyId } = request.user;
  const { prisma } = request;
  const body = request.body;
  const resault = await createUserService(prisma, body, outletId, companyId);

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
  const { outletId } = request.user;
  const { prisma } = request;
  const resault = await getUsers(prisma, outletId);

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

export const updateStatus = async (
  request: UpdateUserStatus,
  response: Response,
  next: NextFunction
) => {
  const { userId } = request.user;
  const { isActive } = request.body;
  const { prisma } = request;
  const resault = await updateUserStatus(prisma, userId, isActive);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "Berhasil memperbarui status karyawan");
};

export const updateRole = async (
  request: UpdateUserRole,
  response: Response,
  next: NextFunction
) => {
  const { userId } = request.user;
  const { role } = request.body;
  const { prisma } = request;
  const resault = await updateUserRole(prisma, userId, role);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "Berhasil memperbarui role karyawan");
};
