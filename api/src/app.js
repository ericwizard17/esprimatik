import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./modules/auth/auth.routes.js";
import jokeRoutes from "./modules/jokes/joke.routes.js";
import voteRoutes from "./modules/votes/vote.routes.js";
import rankingRoutes from "./modules/rankings/ranking.routes.js";
import moderationRoutes from "./modules/moderation/moderation.routes.js";
import categoryRoutes from "./modules/categories/category.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { rateLimiter } from "./middlewares/ratelimit.middleware.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Global rate limiter
app.use(rateLimiter);

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/jokes", jokeRoutes);
app.use("/api/votes", voteRoutes);
app.use("/api/rankings", rankingRoutes);
app.use("/api/moderation", moderationRoutes);
app.use("/api/categories", categoryRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
});

// Error handler (must be last)
app.use(errorHandler);

export default app;
