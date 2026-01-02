import prisma from "../../config/db.js";
import redis from "../../config/redis.js";
import { getWeekYear } from "../../utils/helpers.js";

export function calculateHotScore(joke) {
    const ageInHours = (Date.now() - joke.createdAt.getTime()) / (1000 * 60 * 60);
    const gravity = 1.8;
    const timeDecay = Math.pow(ageInHours + 2, gravity);

    return joke.netScore / timeDecay;
}

export async function getWeeklyRankings(req, res, next) {
    try {
        const weekYear = req.query.week || getWeekYear();
        const limit = Math.min(parseInt(req.query.limit) || 100, 100);

        // Try cache first
        const cacheKey = `rankings:weekly:${weekYear}`;
        const cached = await redis.get(cacheKey);

        if (cached) {
            return res.json({
                success: true,
                data: {
                    weekYear,
                    rankings: JSON.parse(cached).slice(0, limit),
                    cached: true
                }
            });
        }

        // Compute rankings
        const jokes = await prisma.joke.findMany({
            where: {
                weekYear,
                deletedAt: null,
                isApproved: true
            },
            orderBy: { netScore: 'desc' },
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
                }
            }
        });

        const rankings = jokes.map((joke, index) => ({
            rank: index + 1,
            joke: {
                id: joke.id,
                content: joke.content,
                author: joke.user,
                category: joke.category,
                netScore: joke.netScore,
                upvotesCount: joke.upvotesCount,
                downvotesCount: joke.downvotesCount,
                createdAt: joke.createdAt
            }
        }));

        // Cache for 10 minutes
        await redis.setex(cacheKey, 600, JSON.stringify(rankings));

        res.json({
            success: true,
            data: {
                weekYear,
                rankings,
                generatedAt: new Date().toISOString()
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function getTopComedians(req, res, next) {
    try {
        const timeRange = req.query.timeRange || 'all'; // week, month, all
        const limit = Math.min(parseInt(req.query.limit) || 50, 100);

        let dateFilter = {};
        if (timeRange === 'week') {
            dateFilter = { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
        } else if (timeRange === 'month') {
            dateFilter = { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
        }

        // Get users with their joke stats
        const users = await prisma.user.findMany({
            where: {
                deletedAt: null,
                isBanned: false,
                jokes: {
                    some: {
                        deletedAt: null,
                        ...(Object.keys(dateFilter).length > 0 && { createdAt: dateFilter })
                    }
                }
            },
            select: {
                id: true,
                username: true,
                displayName: true,
                avatarUrl: true,
                reputationScore: true,
                totalJokesSubmitted: true,
                totalVotesReceived: true,
                jokes: {
                    where: {
                        deletedAt: null,
                        ...(Object.keys(dateFilter).length > 0 && { createdAt: dateFilter })
                    },
                    select: {
                        netScore: true,
                        upvotesCount: true
                    }
                }
            },
            orderBy: { reputationScore: 'desc' },
            take: limit
        });

        const comedians = users.map((user, index) => {
            const totalUpvotes = user.jokes.reduce((sum, j) => sum + j.upvotesCount, 0);
            const totalJokes = user.jokes.length;
            const avgScore = totalJokes > 0 ? totalUpvotes / totalJokes : 0;
            const topJokeScore = Math.max(...user.jokes.map(j => j.netScore), 0);

            return {
                rank: index + 1,
                user: {
                    id: user.id,
                    username: user.username,
                    displayName: user.displayName,
                    avatarUrl: user.avatarUrl,
                    reputationScore: user.reputationScore
                },
                stats: {
                    totalJokes,
                    totalUpvotes,
                    avgScore: Math.round(avgScore * 10) / 10,
                    topJokeScore
                }
            };
        });

        res.json({
            success: true,
            data: {
                timeRange,
                comedians
            }
        });
    } catch (error) {
        next(error);
    }
}
