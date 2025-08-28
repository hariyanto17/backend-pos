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

router.post("/", validateCreateTransaction, handleCreateTransaction);
router.post(
  "/items",
  validateAddItemsToTransaction,
  handleAddItemsToTransaction
);
router.get("/", handleGetAllTransactions);

router.get("/:id", handleGetTransactionById);

export default router;
