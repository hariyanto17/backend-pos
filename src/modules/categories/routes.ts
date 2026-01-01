import { Router } from "express";
import { catchAsync } from "../../utils";
import {
  createCategory,
  getCategoryList,
  updateCategory,
  deleteCategory,
} from "./controller";
import { validateCreateCategory, validateUpdateCategory } from "./validation";
import { Role } from "@prisma/client";
import { authenticateBusiness, authorizeBusiness } from "../../shared";

const router = Router();

router.use(authenticateBusiness);

router.post(
  "/",
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  validateCreateCategory,
  catchAsync(createCategory)
);

router.get("/", catchAsync(getCategoryList));

router.patch(
  "/:categoryId",
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  validateUpdateCategory,
  catchAsync(updateCategory)
);

router.delete(
  "/:categoryId",
  authorizeBusiness(Role.OWNER),
  catchAsync(deleteCategory)
);

export default router;
