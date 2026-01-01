import { Role } from "@prisma/client";
import { Router } from "express";
import {
  authenticate,
  authenticateBusiness,
  authorizeBusiness,
  tenantResolver,
} from "../../shared";
import { catchAsync } from "../../utils";
import {
  createUser,
  employeList,
  updateRole,
  updateStatus,
} from "./controller";
import { validateCreateUser } from "./validation";

const router = Router();

router.use(authenticateBusiness);

// OWNER & MANAGER
router.get(
  "/",
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  catchAsync(employeList)
);

// OWNER only
router.post(
  "/",
  authorizeBusiness(Role.OWNER),
  validateCreateUser,
  catchAsync(createUser)
);

router.patch(
  "/:userId/status",
  authorizeBusiness(Role.OWNER),
  catchAsync(updateStatus)
);

router.patch(
  "/:userId/role",
  authorizeBusiness(Role.OWNER),
  catchAsync(updateRole)
);

export default router;
