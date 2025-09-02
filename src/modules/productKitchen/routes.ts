import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";
import {
  handleGetKitchensForProduct,
  handleGetProductsForKitchen,
  handleLinkProductToKitchen,
  handleUnlinkProductFromKitchen,
} from "./controller";
import { cathcAsync } from "../../utils";

const router = Router();

router.post(
  "/products/:productId/kitchens/:kitchenId",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleLinkProductToKitchen)
);

router.delete(
  "/products/:productId/kitchens/:kitchenId",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleUnlinkProductFromKitchen)
);

router.get(
  "/products/:productId/kitchens",
  authenticate(UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleGetKitchensForProduct)
);

router.get(
  "/kitchens/:kitchenId/products",
  authenticate(UserRole.OWNER, UserRole.MANAGER, UserRole.KITCHEN),
  cathcAsync(handleGetProductsForKitchen)
);

export default router;
