import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";
import {
  handleCreateKitchen,
  handleDeleteKitchen,
  handleGetKitchenById,
  handleGetKitchens,
  handleUpdateKitchen,
} from "./controller";
import { cathcAsync } from "../../utils";
import { validateCreateKitchen, validateUpdateKitchen } from "./validation";

const router = Router();

router.get(
  "/",
  validateCreateKitchen,
  authenticate(
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.WAITER,
    UserRole.KITCHEN
  ),
  cathcAsync(handleGetKitchens)
);

router.get(
  "/:kitchenId",
  authenticate(
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.WAITER,
    UserRole.KITCHEN
  ),
  cathcAsync(handleGetKitchenById)
);

router.post(
  "/",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleCreateKitchen)
);
router.patch(
  "/:kitchenId",
  validateUpdateKitchen,
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleUpdateKitchen)
);
router.delete(
  "/:kitchenId",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleDeleteKitchen)
);

export default router;
