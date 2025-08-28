import { Router } from "express";
import {
  validateLogin,
  validateRefreshToken,
  validateRegister,
} from "./validation";
import { getMe, login, refreshToken, register } from "./controller";
import { authenticate } from "../../shared";
import { cathcAsync } from "../../utils";
import { UserRole } from "../../generated/prisma";

const router = Router();

router.post("/register", validateRegister, cathcAsync(register));
router.post("/login", validateLogin, cathcAsync(login));
router.post("/refresh-token", validateRefreshToken, cathcAsync(refreshToken));
router.get(
  "/me",
  authenticate(
    UserRole.DEVELOPER,
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.CASHIER,
    UserRole.WAITER,
    UserRole.KITCHEN
  ),
  cathcAsync(getMe)
);

export default router;
