import { Router } from "express";
import { reportJoke, getReports, reviewReport } from "./moderation.controller.js";
import { authenticate, requireRole } from "../../middlewares/auth.middleware.js";
import { strictRateLimit } from "../../middlewares/ratelimit.middleware.js";

const router = Router();

router.post("/report", authenticate, strictRateLimit(20, 86400), reportJoke); // 20 reports per day
router.get("/reports", authenticate, requireRole(["MODERATOR"]), getReports);
router.patch("/reports/:id", authenticate, requireRole(["MODERATOR"]), reviewReport);

export default router;
