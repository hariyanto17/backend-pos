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
import { cathcAsync } from "../../utils";

const router = Router();

router.post(
  "/:extraGroupId",
  validateCreateProductExtraOption,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleCreateProductExtraOption)
);

router.patch(
  "/:optionId",
  validateUpdateProductExtraOption,
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleUpdateProductExtraOption)
);
router.delete(
  "/:optionId",
  authenticate(UserRole.DEVELOPER, UserRole.OWNER, UserRole.MANAGER),
  cathcAsync(handleDeleteProductExtraOption)
);

export default router;
