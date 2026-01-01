import { Router } from "express";
import { checkout, voidTransaction } from "./controller";

import { Role } from "@prisma/client";
import { catchAsync } from "../../utils";
import { authenticateBusiness, authorizeBusiness } from "../../shared";

const router = Router();

router.post(
  "/checkout",
  authenticateBusiness,
  authorizeBusiness(Role.CASHIER, Role.MANAGER, Role.OWNER),
  catchAsync(checkout)
);

router.post(
  "/transactions/:transactionId/void",
  authenticateBusiness,
  authorizeBusiness(Role.OWNER, Role.MANAGER),
  catchAsync(voidTransaction)
);

export default router;
