import { Router } from "express";
import { vote, removeVote } from "./vote.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { strictRateLimit } from "../../middlewares/ratelimit.middleware.js";

const router = Router();

router.post("/", authenticate, strictRateLimit(100, 60), vote); // 100 votes per minute
router.delete("/:jokeId", authenticate, removeVote);

export default router;
