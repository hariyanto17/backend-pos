import { Router } from "express";
import { authenticate } from "../../shared";
import { cathcAsync } from "../../utils";

import { validateCreateCategory, validateUpdateCategory } from "./validation";
import {
  createCategory,
  deleteCategory,
  getCategoryById,
  getCategorys,
  updateCategory,
} from "./controller";
import { UserRole } from "../../generated/prisma";

const router = Router();

router.post(
  "/",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  validateCreateCategory,
  cathcAsync(createCategory)
);
router.get(
  "/",
  authenticate(
    UserRole.DEVELOPER,
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.CASHIER,
    UserRole.WAITER,
    UserRole.KITCHEN
  ),
  cathcAsync(getCategorys)
);
router.get(
  "/:categoryId",
  authenticate(
    UserRole.DEVELOPER,
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.CASHIER,
    UserRole.WAITER,
    UserRole.KITCHEN
  ),
  cathcAsync(getCategoryById)
);
router.patch(
  "/:categoryId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  validateUpdateCategory,
  cathcAsync(updateCategory)
);
router.delete(
  "/:categoryId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(deleteCategory)
);

export default router;
