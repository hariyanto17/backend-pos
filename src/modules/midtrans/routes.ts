import { Router } from "express";
import { handleWebhook } from "./controller";
import { cathcAsync } from "../../utils";

const router = Router();

router.post("/webhook", cathcAsync(handleWebhook));
export default router;
