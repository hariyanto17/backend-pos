import { Router } from "express";
import { UserRole } from "../../generated/prisma";
import { authenticate } from "../../shared";

import {
  validateCreateProductExtraOption,
  validateUpdateProductExtraOption,
} from "./validation";
import {
  handleCreateProductExtraOption,
  handleDeleteProductExtraOption,
  handleUpdateProductExtraOption,
} from "./controller";

const router = Router();

router.post(
  "/:extraGroupId",
  validateCreateProductExtraOption,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleCreateProductExtraOption
);

router.patch(
  "/:optionId",
  validateUpdateProductExtraOption,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleUpdateProductExtraOption
);
router.delete(
  "/:optionId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  handleDeleteProductExtraOption
);

export default router;
