import bcrypt from "bcrypt";
import { z } from "zod";
import prisma from "../../config/db.js";
import { generateToken } from "../../utils/jwt.js";
import { AppError } from "../../middlewares/error.middleware.js";

const registerSchema = z.object({
    username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/),
    email: z.string().email(),
    password: z.string().min(8),
    displayName: z.string().min(1).max(100).optional()
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string()
});

export async function register(req, res, next) {
    try {
        const data = registerSchema.parse(req.body);

        // Check if user exists
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: data.email },
                    { username: data.username }
                ]
            }
        });

        if (existingUser) {
            throw new AppError("Email or username already exists", 409);
        }

        // Hash password
        const passwordHash = await bcrypt.hash(data.password, 10);

        // Create user
        const user = await prisma.user.create({
            data: {
                username: data.username,
                email: data.email,
                passwordHash,
                displayName: data.displayName || data.username
            },
            select: {
                id: true,
                username: true,
                email: true,
                displayName: true,
                avatarUrl: true,
                reputationScore: true,
                createdAt: true
            }
        });

        // Generate token
        const token = generateToken({ userId: user.id });

        res.status(201).json({
            success: true,
            data: {
                user,
                token
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const data = loginSchema.parse(req.body);

        // Find user
        const user = await prisma.user.findUnique({
            where: { email: data.email }
        });

        if (!user || !user.passwordHash) {
            throw new AppError("Invalid credentials", 401);
        }

        // Check password
        const isValid = await bcrypt.compare(data.password, user.passwordHash);

        if (!isValid) {
            throw new AppError("Invalid credentials", 401);
        }

        // Check if banned
        if (user.isBanned) {
            if (user.banExpiresAt && new Date() > user.banExpiresAt) {
                // Unban
                await prisma.user.update({
                    where: { id: user.id },
                    data: { isBanned: false, banExpiresAt: null }
                });
            } else {
                throw new AppError("Your account is banned", 403);
            }
        }

        // Generate token
        const token = generateToken({ userId: user.id });

        res.json({
            success: true,
            data: {
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    displayName: user.displayName,
                    avatarUrl: user.avatarUrl,
                    reputationScore: user.reputationScore,
                    isModerator: user.isModerator
                },
                token
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function me(req, res, next) {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                username: true,
                email: true,
                displayName: true,
                bio: true,
                avatarUrl: true,
                reputationScore: true,
                totalJokesSubmitted: true,
                totalVotesReceived: true,
                isModerator: true,
                createdAt: true
            }
        });

        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
}
