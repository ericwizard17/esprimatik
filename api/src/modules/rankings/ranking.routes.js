import { Router } from "express";
import { getWeeklyRankings, getTopComedians } from "./ranking.controller.js";

const router = Router();

router.get("/weekly", getWeeklyRankings);
router.get("/comedians", getTopComedians);

export default router;
