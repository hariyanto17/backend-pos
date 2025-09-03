import { Request, Response, NextFunction } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  getAnnualSalesReport,
  getBestSellingProducts,
  getDailySalesReport,
  getMonthlySalesReport,
  getRawMaterialUsageReport,
} from "./service";

export const handleGetDailySalesReport = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const dateStr = request.query.date as string;
  const { companyId } = request.user.company;
  const resault = await getDailySalesReport(companyId, new Date(dateStr));

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "data laporan harian");
};

export const handleGetBestSellingProducts = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { startDate, endDate } = request.query;
  const { companyId } = request.user.company;
  const resault = await getBestSellingProducts(
    companyId,
    new Date(startDate as string),
    new Date(endDate as string)
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "produk yang paling laku");
};

export const handleGetRawMaterialUsageReport = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { startDate, endDate } = request.query;
  const { companyId } = request.user.company;
  const resault = await getRawMaterialUsageReport(
    companyId,
    new Date(startDate as string),
    new Date(endDate as string)
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "material yang digunakan");
};

export const handleGetMonthlySalesReport = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const yearStr = request.query.year as string;
  const year = parseInt(yearStr, 10);
  const { companyId } = request.user.company;
  const resault = await getMonthlySalesReport(companyId, year);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "data laporan bulanan");
};

export const handleGetAnnualSalesReport = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await getAnnualSalesReport(companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "data laporan tahunan");
};
