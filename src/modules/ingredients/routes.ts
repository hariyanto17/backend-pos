import { Router } from "express";
import { catchAsync } from "../../utils";
import {
  createIngredient,
  getIngredientList,
  updateIngredient,
  deleteIngredient,
} from "./controller";
import {
  validateCreateIngredient,
  validateUpdateIngredient,
} from "./validation";
import { Role } from "@prisma/client";
import { authenticateBusiness, authorizeBusiness } from "../../shared";

const router = Router();

router.use(authenticateBusiness);

router.post(
  "/",
  authorizeBusiness(Role.OWNER, Role.MANAGER, Role.WAREHOUSE),
  validateCreateIngredient,
  catchAsync(createIngredient)
);

router.get("/", catchAsync(getIngredientList));

router.patch(
  "/:ingredientId",
  authorizeBusiness(Role.OWNER, Role.MANAGER, Role.WAREHOUSE),
  validateUpdateIngredient,
  catchAsync(updateIngredient)
);

router.delete(
  "/:ingredientId",
  authorizeBusiness(Role.OWNER),
  catchAsync(deleteIngredient)
);

export default router;
