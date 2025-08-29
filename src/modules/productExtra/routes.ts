import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";
import {
  handleCreateProductExtraGroup,
  handleDeleteProductExtraGroup,
  handleGetProductExtraGroups,
  handleUpdateProductExtraGroup,
  handleLinkExtraGroupToProduct,
  handleUnlinkExtraGroupFromProduct,
} from "./controller";
import {
  validateCreateProductExtraGroup,
  validateUpdateProductExtraGroup,
} from "./validation";

const router = Router();

router.post(
  "/",
  validateCreateProductExtraGroup,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleCreateProductExtraGroup
);
router.get(
  "/",
  authenticate(
    UserRole.DEVELOPER,
    UserRole.OWNER,
    UserRole.MANAGER,
    UserRole.CASHIER,
    UserRole.WAITER,
    UserRole.EMPLOYEE
  ),
  handleGetProductExtraGroups
);
router.patch(
  "/:extraGroupId",
  validateUpdateProductExtraGroup,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleUpdateProductExtraGroup
);
router.delete(
  "/:extraGroupId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleDeleteProductExtraGroup
);

router.post(
  "/:productId/link-extra-group",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleLinkExtraGroupToProduct
);

// ✅ Memutuskan tautan grup extra dari produk
router.delete(
  "/:productId/unlink-extra-group/:extraGroupId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleUnlinkExtraGroupFromProduct
);

export default router;
