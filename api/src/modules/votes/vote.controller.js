import { z } from "zod";
import prisma from "../../config/db.js";
import { AppError } from "../../middlewares/error.middleware.js";

const voteSchema = z.object({
    jokeId: z.string().uuid(),
    value: z.number().int().min(-1).max(1).refine(val => val === 1 || val === -1, {
        message: "Vote value must be 1 (upvote) or -1 (downvote)"
    })
});

function getVoteWeight(reputationScore) {
    if (reputationScore < 100) return 0.5;
    if (reputationScore < 500) return 1.0;
    if (reputationScore < 2000) return 1.5;
    return 2.0;
}

export async function vote(req, res, next) {
    try {
        const data = voteSchema.parse(req.body);

        // Check if joke exists
        const joke = await prisma.joke.findUnique({
            where: { id: data.jokeId }
        });

        if (!joke || joke.deletedAt) {
            throw new AppError("Joke not found", 404);
        }

        // Can't vote on own jokes
        if (joke.userId === req.user.id) {
            throw new AppError("You cannot vote on your own jokes", 403);
        }

        // Calculate vote weight based on user reputation
        const weight = getVoteWeight(req.user.reputationScore);

        // Check if user already voted
        const existingVote = await prisma.vote.findUnique({
            where: {
                userId_jokeId: {
                    userId: req.user.id,
                    jokeId: data.jokeId
                }
            }
        });

        let updatedJoke;

        if (existingVote) {
            // Update existing vote
            if (existingVote.value === data.value) {
                // Same vote, no change
                return res.json({
                    success: true,
                    data: {
                        jokeId: data.jokeId,
                        userVote: data.value,
                        upvotesCount: joke.upvotesCount,
                        downvotesCount: joke.downvotesCount,
                        netScore: joke.netScore
                    }
                });
            }

            // Switch vote (upvote -> downvote or vice versa)
            await prisma.$transaction(async (tx) => {
                // Update vote
                await tx.vote.update({
                    where: {
                        userId_jokeId: {
                            userId: req.user.id,
                            jokeId: data.jokeId
                        }
                    },
                    data: { value: data.value, weight }
                });

                // Update joke counts
                const upvoteDelta = data.value === 1 ? 1 : -1;
                const downvoteDelta = data.value === -1 ? 1 : -1;

                updatedJoke = await tx.joke.update({
                    where: { id: data.jokeId },
                    data: {
                        upvotesCount: { increment: upvoteDelta },
                        downvotesCount: { increment: downvoteDelta },
                        netScore: { increment: upvoteDelta * 2 } // Change by 2 (remove old, add new)
                    }
                });
            });
        } else {
            // Create new vote
            await prisma.$transaction(async (tx) => {
                await tx.vote.create({
                    data: {
                        userId: req.user.id,
                        jokeId: data.jokeId,
                        value: data.value,
                        weight
                    }
                });

                updatedJoke = await tx.joke.update({
                    where: { id: data.jokeId },
                    data: {
                        upvotesCount: { increment: data.value === 1 ? 1 : 0 },
                        downvotesCount: { increment: data.value === -1 ? 1 : 0 },
                        netScore: { increment: data.value }
                    }
                });

                // Update joke author's reputation
                await tx.user.update({
                    where: { id: joke.userId },
                    data: {
                        totalVotesReceived: { increment: 1 },
                        reputationScore: { increment: data.value * 10 } // +10 for upvote, -10 for downvote
                    }
                });
            });
        }

        res.json({
            success: true,
            data: {
                jokeId: data.jokeId,
                userVote: data.value,
                upvotesCount: updatedJoke.upvotesCount,
                downvotesCount: updatedJoke.downvotesCount,
                netScore: updatedJoke.netScore
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function removeVote(req, res, next) {
    try {
        const { jokeId } = req.params;

        const existingVote = await prisma.vote.findUnique({
            where: {
                userId_jokeId: {
                    userId: req.user.id,
                    jokeId
                }
            },
            include: { joke: true }
        });

        if (!existingVote) {
            throw new AppError("Vote not found", 404);
        }

        await prisma.$transaction(async (tx) => {
            // Delete vote
            await tx.vote.delete({
                where: {
                    userId_jokeId: {
                        userId: req.user.id,
                        jokeId
                    }
                }
            });

            // Update joke counts
            await tx.joke.update({
                where: { id: jokeId },
                data: {
                    upvotesCount: { decrement: existingVote.value === 1 ? 1 : 0 },
                    downvotesCount: { decrement: existingVote.value === -1 ? 1 : 0 },
                    netScore: { decrement: existingVote.value }
                }
            });

            // Update author reputation
            await tx.user.update({
                where: { id: existingVote.joke.userId },
                data: {
                    totalVotesReceived: { decrement: 1 },
                    reputationScore: { decrement: existingVote.value * 10 }
                }
            });
        });

        const updatedJoke = await prisma.joke.findUnique({
            where: { id: jokeId },
            select: {
                upvotesCount: true,
                downvotesCount: true,
                netScore: true
            }
        });

        res.json({
            success: true,
            data: {
                jokeId,
                userVote: null,
                ...updatedJoke
            }
        });
    } catch (error) {
        next(error);
    }
}
