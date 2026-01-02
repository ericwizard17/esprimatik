import { z } from "zod";
import prisma from "../../config/db.js";
import { AppError } from "../../middlewares/error.middleware.js";
import { hashContent, calculateSimilarity, getWeekYear } from "../../utils/helpers.js";
import { scoreJokeWithAI, improveJokeWithAI } from "../ai/ai.service.js";
import { calculateHotScore } from "../rankings/ranking.service.js";

const createJokeSchema = z.object({
    content: z.string().min(10).max(500),
    categoryId: z.number().int().positive().optional()
});

const updateJokeSchema = z.object({
    content: z.string().min(10).max(500).optional(),
    categoryId: z.number().int().positive().optional()
});

export async function getJokes(req, res, next) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = Math.min(parseInt(req.query.limit) || 20, 100);
        const sortBy = req.query.sortBy || 'hot'; // hot, new, top
        const categoryId = req.query.categoryId ? parseInt(req.query.categoryId) : null;

        const skip = (page - 1) * limit;

        const where = {
            deletedAt: null,
            isApproved: true,
            ...(categoryId && { categoryId })
        };

        let orderBy;
        if (sortBy === 'new') {
            orderBy = { createdAt: 'desc' };
        } else if (sortBy === 'top') {
            orderBy = { netScore: 'desc' };
        } else {
            // For 'hot', we'll calculate scores in-memory (simplified)
            orderBy = { netScore: 'desc' };
        }

        const [jokes, total] = await Promise.all([
            prisma.joke.findMany({
                where,
                orderBy,
                skip,
                take: limit,
                include: {
                    user: {
                        select: {
                            id: true,
                            username: true,
                            displayName: true,
                            avatarUrl: true,
                            reputationScore: true
                        }
                    },
                    category: {
                        select: {
                            id: true,
                            name: true,
                            slug: true,
                            icon: true
                        }
                    },
                    ...(req.user && {
                        votes: {
                            where: { userId: req.user.id },
                            select: { value: true }
                        }
                    })
                }
            }),
            prisma.joke.count({ where })
        ]);

        // Format response
        const formattedJokes = jokes.map(joke => ({
            id: joke.id,
            content: joke.content,
            author: joke.user,
            category: joke.category,
            upvotesCount: joke.upvotesCount,
            downvotesCount: joke.downvotesCount,
            netScore: joke.netScore,
            viewsCount: joke.viewsCount,
            sharesCount: joke.sharesCount,
            userVote: req.user && joke.votes?.[0]?.value || null,
            isFeatured: joke.isFeatured,
            createdAt: joke.createdAt,
            weekYear: joke.weekYear
        }));

        res.json({
            success: true,
            data: {
                jokes: formattedJokes,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit),
                    hasNext: page < Math.ceil(total / limit),
                    hasPrev: page > 1
                }
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function getJoke(req, res, next) {
    try {
        const { id } = req.params;

        const joke = await prisma.joke.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        displayName: true,
                        avatarUrl: true,
                        reputationScore: true
                    }
                },
                category: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                        icon: true
                    }
                },
                ...(req.user && {
                    votes: {
                        where: { userId: req.user.id },
                        select: { value: true }
                    }
                })
            }
        });

        if (!joke || joke.deletedAt) {
            throw new AppError("Joke not found", 404);
        }

        // Increment view count (async, don't wait)
        prisma.joke.update({
            where: { id },
            data: { viewsCount: { increment: 1 } }
        }).catch(err => console.error("Failed to increment view count:", err));

        res.json({
            success: true,
            data: {
                id: joke.id,
                content: joke.content,
                author: joke.user,
                category: joke.category,
                upvotesCount: joke.upvotesCount,
                downvotesCount: joke.downvotesCount,
                netScore: joke.netScore,
                viewsCount: joke.viewsCount + 1,
                sharesCount: joke.sharesCount,
                userVote: req.user && joke.votes?.[0]?.value || null,
                aiScore: joke.aiScore,
                createdAt: joke.createdAt
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function createJoke(req, res, next) {
    try {
        const data = createJokeSchema.parse(req.body);

        // Check duplicate
        const contentHash = hashContent(data.content);
        const existingJoke = await prisma.joke.findUnique({
            where: { contentHash }
        });

        if (existingJoke) {
            throw new AppError("This joke has already been posted", 409);
        }

        // Check similarity with recent jokes
        const recentJokes = await prisma.joke.findMany({
            where: {
                createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
            },
            select: { content: true },
            take: 100
        });

        for (const joke of recentJokes) {
            const similarity = calculateSimilarity(data.content, joke.content);
            if (similarity > 0.9) {
                throw new AppError("A very similar joke already exists", 409);
            }
        }

        // Get AI score (async, don't block)
        let aiScore = null;
        try {
            aiScore = await scoreJokeWithAI(data.content);
        } catch (err) {
            console.error("AI scoring failed:", err);
        }

        // Create joke
        const joke = await prisma.joke.create({
            data: {
                content: data.content,
                contentHash,
                userId: req.user.id,
                categoryId: data.categoryId,
                aiScore,
                weekYear: getWeekYear()
            },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        displayName: true,
                        avatarUrl: true
                    }
                },
                category: true
            }
        });

        // Update user stats
        await prisma.user.update({
            where: { id: req.user.id },
            data: { totalJokesSubmitted: { increment: 1 } }
        });

        res.status(201).json({
            success: true,
            data: {
                id: joke.id,
                content: joke.content,
                author: joke.user,
                category: joke.category,
                aiScore: joke.aiScore,
                upvotesCount: 0,
                downvotesCount: 0,
                netScore: 0,
                createdAt: joke.createdAt
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function updateJoke(req, res, next) {
    try {
        const { id } = req.params;
        const data = updateJokeSchema.parse(req.body);

        const joke = await prisma.joke.findUnique({
            where: { id },
            include: { votes: true }
        });

        if (!joke || joke.deletedAt) {
            throw new AppError("Joke not found", 404);
        }

        if (joke.userId !== req.user.id && !req.user.isModerator) {
            throw new AppError("Not authorized", 403);
        }

        // Check if joke can be edited (within 30 mins and <10 votes)
        const ageInMinutes = (Date.now() - joke.createdAt.getTime()) / (1000 * 60);
        const totalVotes = joke.votes.length;

        if (ageInMinutes > 30 || totalVotes >= 10) {
            throw new AppError("Joke can no longer be edited", 403);
        }

        const updated = await prisma.joke.update({
            where: { id },
            data: {
                ...(data.content && {
                    content: data.content,
                    contentHash: hashContent(data.content)
                }),
                ...(data.categoryId && { categoryId: data.categoryId })
            },
            include: {
                user: {
                    select: {
                        id: true,
                        username: true,
                        displayName: true
                    }
                },
                category: true
            }
        });

        res.json({
            success: true,
            data: updated
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteJoke(req, res, next) {
    try {
        const { id } = req.params;

        const joke = await prisma.joke.findUnique({
            where: { id }
        });

        if (!joke || joke.deletedAt) {
            throw new AppError("Joke not found", 404);
        }

        if (joke.userId !== req.user.id && !req.user.isModerator) {
            throw new AppError("Not authorized", 403);
        }

        // Soft delete
        await prisma.joke.update({
            where: { id },
            data: { deletedAt: new Date() }
        });

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

export async function improveJoke(req, res, next) {
    try {
        const { joke } = req.body;

        if (!joke || typeof joke !== 'string') {
            throw new AppError("Joke content is required", 400);
        }

        const improved = await improveJokeWithAI(joke);

        res.json({
            success: true,
            data: {
                original: joke,
                improved: improved
            }
        });
    } catch (error) {
        next(error);
    }
}
