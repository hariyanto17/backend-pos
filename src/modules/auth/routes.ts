import { Router } from "express";
import { catchAsync } from "../../utils";
import { login, refreshToken, logout } from "./controller";
import { validateLogin, validateRefreshToken } from "./validation";

const router = Router();

router.post("/login", validateLogin, catchAsync(login));
router.post("/refresh", validateRefreshToken, catchAsync(refreshToken));
router.post("/logout", validateRefreshToken, catchAsync(logout));

export default router;
