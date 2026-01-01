import { Router } from "express";
import { catchAsync } from "../../utils";

import { Role } from "@prisma/client";
import { authenticateBusiness, authorizeBusiness } from "../../shared";
import {
  createOutlet,
  getOutletDetail,
  getOutlets,
  updateOutlet,
} from "./controller";
import { validateCreateOutlet, validateUpdateOutlet } from "./validation";

const router = Router();

router.use(authenticateBusiness);

// OWNER only
router.post(
  "/",
  authorizeBusiness(Role.OWNER),
  validateCreateOutlet,
  catchAsync(createOutlet)
);

// OWNER & MANAGER
router.get(
  "/",
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  catchAsync(getOutlets)
);

// OWNER & MANAGER
router.get(
  "/:outletId",
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  catchAsync(getOutletDetail)
);

// OWNER only
router.patch(
  "/:outletId",
  authorizeBusiness(Role.OWNER),
  validateUpdateOutlet,
  catchAsync(updateOutlet)
);

export default router;
