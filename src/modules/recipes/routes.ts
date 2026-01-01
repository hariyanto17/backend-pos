import { Router } from "express";
import { catchAsync } from "../../utils";
import {
  createOrUpdateRecipe,
  getRecipeDetail,
  deleteRecipe,
} from "./controller";
import { validateRecipe } from "./validation";
import { Role } from "@prisma/client";
import { authenticateBusiness, authorizeBusiness } from "../../shared";

const router = Router();

router.use(authenticateBusiness);

router.get("/:productId", catchAsync(getRecipeDetail));

router.post(
  "/:productId",
  authorizeBusiness(Role.OWNER, Role.MANAGER, Role.KITCHEN),
  validateRecipe,
  catchAsync(createOrUpdateRecipe)
);

router.delete(
  "/:productId",
  authorizeBusiness(Role.OWNER),
  catchAsync(deleteRecipe)
);

export default router;
