import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";
import {
  handleCreateTable,
  handleGetAllTable,
  handleGetTableById,
  handleUpdateTable,
  handleDeleteTable,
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

router.patch(
  "/:tableId",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  handleUpdateTable
);

router.delete(
  "/:tableId",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  handleDeleteTable
);
export default router;
