import { verifyToken } from "../utils/jwt.js";
import prisma from "../config/db.js";

export async function authenticate(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "No token provided" });
        }

        const token = authHeader.substring(7);
        const decoded = verifyToken(token);

        if (!decoded) {
            return res.status(401).json({ error: "Invalid or expired token" });
        }

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            select: {
                id: true,
                username: true,
                email: true,
                displayName: true,
                avatarUrl: true,
                reputationScore: true,
                isModerator: true,
                isBanned: true,
                banExpiresAt: true
            }
        });

        if (!user) {
            return res.status(401).json({ error: "User not found" });
        }

        // Check if user is banned
        if (user.isBanned) {
            if (user.banExpiresAt && new Date() > user.banExpiresAt) {
                // Ban expired, unban user
                await prisma.user.update({
                    where: { id: user.id },
                    data: { isBanned: false, banExpiresAt: null }
                });
            } else {
                return res.status(403).json({
                    error: "Your account is banned",
                    banExpiresAt: user.banExpiresAt
                });
            }
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Auth middleware error:", error);
        res.status(500).json({ error: "Authentication failed" });
    }
}

export function optionalAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        req.user = null;
        return next();
    }

    return authenticate(req, res, next);
}

export function requireRole(roles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: "Authentication required" });
        }

        const userRole = req.user.isModerator ? "MODERATOR" : "USER";

        if (!roles.includes(userRole)) {
            return res.status(403).json({ error: "Insufficient permissions" });
        }

        next();
    };
}
