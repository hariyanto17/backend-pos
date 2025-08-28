import { Router } from "express";
import { authenticate } from "../../shared";
import { cathcAsync } from "../../utils";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct,
} from "./controller";
import { validateCreateProduct, validateUpdateProduct } from "./validation";
import { UserRole } from "../../generated/prisma";

const router = Router();

router.post(
  "/",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  validateCreateProduct,
  cathcAsync(createProduct)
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
  cathcAsync(getProducts)
);
router.get(
  "/:productId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(getProductById)
);
router.patch(
  "/:productId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  validateUpdateProduct,
  cathcAsync(updateProduct)
);
router.delete(
  "/:productId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(deleteProduct)
);

export default router;
