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
import { cathcAsync } from "../../utils";

const router = Router();

router.post(
  "/",
  validateCreateTable,
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleCreateTable)
);

router.get(
  "/",
  authenticate(
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.WAITER,
    UserRole.CASHIER
  ),
  cathcAsync(handleGetAllTable)
);

router.get(
  "/:tableId",
  authenticate(
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.WAITER,
    UserRole.CASHIER
  ),
  cathcAsync(handleGetTableById)
);

router.patch(
  "/:tableId",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleUpdateTable)
);

router.delete(
  "/:tableId",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleDeleteTable)
);
export default router;
