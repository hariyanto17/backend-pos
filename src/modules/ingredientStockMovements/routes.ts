import { Router } from "express";
import { catchAsync } from "../../utils";
import { createStockMovement, getStockMovements } from "./controller";
import { validateStockMovement } from "./validation";
import { Role } from "@prisma/client";
import { authenticateBusiness, authorizeBusiness } from "../../shared";

const router = Router();

router.use(authenticateBusiness);

router.get(
  "/",
  authorizeBusiness(Role.OWNER, Role.MANAGER, Role.WAREHOUSE, Role.KITCHEN),
  catchAsync(getStockMovements)
);

router.post(
  "/",
  authorizeBusiness(Role.OWNER, Role.MANAGER, Role.WAREHOUSE, Role.KITCHEN),
  validateStockMovement,
  catchAsync(createStockMovement)
);

export default router;
