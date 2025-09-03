import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";

import { cathcAsync } from "../../utils";
import {
  handleGetAnnualSalesReport,
  handleGetBestSellingProducts,
  handleGetDailySalesReport,
  handleGetMonthlySalesReport,
  handleGetRawMaterialUsageReport,
} from "./controller";

const router = Router();

router.use(authenticate(UserRole.OWNER, UserRole.MANAGER));

router.get("/daily-sales", cathcAsync(handleGetDailySalesReport));
router.get("/best-selling-products", cathcAsync(handleGetBestSellingProducts));
router.get("/raw-material-usage", cathcAsync(handleGetRawMaterialUsageReport));
router.get("/monthly-sales", cathcAsync(handleGetMonthlySalesReport));
router.get("/annual-sales", cathcAsync(handleGetAnnualSalesReport));

export default router;
