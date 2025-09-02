import { Router } from "express";
import { authenticate } from "../../shared";
import {
  validateAddItemsToTransaction,
  validateCreateTransaction,
} from "./validation";
import {
  handleAddItemsToTransaction,
  handleCreateTransaction,
  handleGetAllTransactions,
  handleGetTransactionById,
} from "./controller";
import { UserRole } from "../../generated/prisma";
import { cathcAsync } from "../../utils";

const router = Router();

router.use(
  authenticate(
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.CASHIER,
    UserRole.WAITER,
    UserRole.KITCHEN
  )
);

router.post(
  "/",
  validateCreateTransaction,
  cathcAsync(handleCreateTransaction)
);
router.post(
  "/items",
  validateAddItemsToTransaction,
  cathcAsync(handleAddItemsToTransaction)
);
router.get("/", cathcAsync(handleGetAllTransactions));

router.get("/:id", cathcAsync(handleGetTransactionById));

export default router;
