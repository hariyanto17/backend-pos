import { Router } from "express";
import {
  listOutletStock,
  updateOutletStock,
  listIngredientStock,
  updateIngredientStock,
} from "./controller";
import { catchAsync } from "../../utils";
import { authenticateBusiness } from "../../shared";

const router = Router();
router.use(authenticateBusiness);

// Retail Stock
router.get("/outlets/:outletId", catchAsync(listOutletStock));
router.patch("/outlets/:outletId", catchAsync(updateOutletStock));

// F&B Ingredient Stock
router.get("/warehouses/:warehouseId", catchAsync(listIngredientStock));
router.patch("/warehouses/:warehouseId", catchAsync(updateIngredientStock));

export default router;
