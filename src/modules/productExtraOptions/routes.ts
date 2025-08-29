import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";

import {
  validateCreateProductExtraGroup,
  validateUpdateProductExtraGroup,
} from "./validation";
import {
  handleCreateProductExtraOption,
  handleDeleteProductExtraOption,
  handleUpdateProductExtraOption,
} from "./controller";

const router = Router();

router.post(
  "/:extraGroupId/options",
  validateCreateProductExtraGroup,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleCreateProductExtraOption
);
router.patch(
  "/extra-options/:optionId",
  validateUpdateProductExtraGroup,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleUpdateProductExtraOption
);
router.delete(
  "/extra-options/:optionId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleDeleteProductExtraOption
);

export default router;
