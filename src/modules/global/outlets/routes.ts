import { Router } from "express";
import { catchAsync } from "../../../utils";
import { getCompanyOutlets, getOutletDetailGlobal } from "./controller";
import { authenticate, authorizeGlobal } from "../../../shared";
import { GlobalRole } from "../../../prisma/meta";

const router = Router();

router.use(authenticate);
router.use(
  authorizeGlobal(
    GlobalRole.SUPER_ADMIN,
    GlobalRole.ADMIN_IT,
    GlobalRole.SUPPORT
  )
);

// GET all outlets by company
router.get("/companies/:companyId/outlets", catchAsync(getCompanyOutlets));

// GET outlet detail (cross company)
router.get("/:companyId/outlets/:outletId", catchAsync(getOutletDetailGlobal));

export default router;
