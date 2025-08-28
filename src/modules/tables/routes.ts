import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";
import {
  handleCreateTable,
  handleGetAllTable,
  handleGetTableById,
} from "./controller";
import { validateCreateTable } from "./validation";

const router = Router();

router.post(
  "/",
  validateCreateTable,
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  handleCreateTable
);

router.get(
  "/",
  authenticate(
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.WAITER,
    UserRole.CASHIER
  ),
  handleGetAllTable
);

router.get(
  "/:tableId",
  authenticate(
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.WAITER,
    UserRole.CASHIER
  ),
  handleGetTableById
);

export default router;
