import { Router } from "express";
import { catchAsync } from "../../utils";
import { xenditWebhookController } from "./controller";

const router = Router();

router.post("/xendit/webhook", catchAsync(xenditWebhookController));

export default router;
