import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";
import { cathcAsync } from "../../utils";
import {
  employeList,
  handleDeleteEmployee,
  register,
  updateRole,
} from "./controller";
import { validateRegister } from "./validation";

const router = Router();

router.post(
  "/",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  validateRegister,
  cathcAsync(register)
);

router.get(
  "/",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(employeList)
);

router.patch(
  "/:userId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(updateRole)
);

router.delete(
  "/:userId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleDeleteEmployee)
);

export default router;
