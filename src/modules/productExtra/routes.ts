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
import { cathcAsync } from "../../utils";

const router = Router();

router.post(
  "/",
  validateCreateProductExtraGroup,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleCreateProductExtraGroup)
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
  cathcAsync(handleGetProductExtraGroups)
);
router.patch(
  "/:extraGroupId",
  validateUpdateProductExtraGroup,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleUpdateProductExtraGroup)
);
router.delete(
  "/:extraGroupId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleDeleteProductExtraGroup)
);

router.post(
  "/:productId/link-extra-group",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleLinkExtraGroupToProduct)
);

router.delete(
  "/:productId/unlink-extra-group/:extraGroupId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleUnlinkExtraGroupFromProduct)
);

export default router;
