import { Router } from "express";
import {
    getJokes,
    getJoke,
    createJoke,
    updateJoke,
    deleteJoke,
    improveJoke
} from "./joke.controller.js";
import { authenticate, optionalAuth } from "../../middlewares/auth.middleware.js";
import { strictRateLimit } from "../../middlewares/ratelimit.middleware.js";

const router = Router();

router.get("/", optionalAuth, getJokes);
router.get("/:id", optionalAuth, getJoke);
router.post("/", authenticate, strictRateLimit(10, 3600), createJoke); // 10 jokes per hour
router.post("/improve", authenticate, improveJoke);
router.patch("/:id", authenticate, updateJoke);
router.delete("/:id", authenticate, deleteJoke);

export default router;
