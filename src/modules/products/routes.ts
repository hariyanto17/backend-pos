import { Router } from "express";
import { catchAsync } from "../../utils";
import {
  createProduct,
  getProductList,
  getProductDetail,
  updateProduct,
  updateProductStatus,
} from "./controller";
import { validateCreateproduct, validateUpdateproduct } from "./validation";
import { Role } from "@prisma/client";
import { authenticateBusiness, authorizeBusiness } from "../../shared";

const router = Router();

router.use(authenticateBusiness);

router.post(
  "/",
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  validateCreateproduct,
  catchAsync(createProduct)
);

router.get("/", catchAsync(getProductList));
router.get("/:productId", catchAsync(getProductDetail));

router.patch(
  "/:productId",
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  validateUpdateproduct,
  catchAsync(updateProduct)
);

router.patch(
  "/:productId/status",
  authorizeBusiness(Role.OWNER),
  catchAsync(updateProductStatus)
);

export default router;
