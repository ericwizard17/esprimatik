import { z } from "zod";
import prisma from "../../config/db.js";
import { AppError } from "../../middlewares/error.middleware.js";

const reportSchema = z.object({
    jokeId: z.string().uuid(),
    reason: z.enum(['spam', 'hate_speech', 'plagiarism', 'offensive', 'other']),
    details: z.string().max(500).optional()
});

const reviewSchema = z.object({
    status: z.enum(['dismissed', 'actioned']),
    action: z.enum(['warn_user', 'delete_joke', 'ban_user']).optional(),
    notes: z.string().max(500).optional()
});

export async function reportJoke(req, res, next) {
    try {
        const data = reportSchema.parse(req.body);

        // Check if joke exists
        const joke = await prisma.joke.findUnique({
            where: { id: data.jokeId }
        });

        if (!joke || joke.deletedAt) {
            throw new AppError("Joke not found", 404);
        }

        // Check if user already reported this joke
        const existing = await prisma.report.findFirst({
            where: {
                jokeId: data.jokeId,
                reporterId: req.user.id,
                status: 'pending'
            }
        });

        if (existing) {
            throw new AppError("You have already reported this joke", 409);
        }

        // Create report
        const report = await prisma.report.create({
            data: {
                jokeId: data.jokeId,
                reporterId: req.user.id,
                reason: data.reason,
                details: data.details
            }
        });

        // Auto-flag if multiple reports
        const reportCount = await prisma.report.count({
            where: {
                jokeId: data.jokeId,
                status: 'pending'
            }
        });

        if (reportCount >= 5) {
            await prisma.joke.update({
                where: { id: data.jokeId },
                data: {
                    isApproved: false,
                    moderationNotes: `Auto-flagged: ${reportCount} reports`
                }
            });
        }

        res.status(201).json({
            success: true,
            data: {
                reportId: report.id,
                status: report.status,
                createdAt: report.createdAt
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function getReports(req, res, next) {
    try {
        const status = req.query.status || 'pending';
        const page = parseInt(req.query.page) || 1;
        const limit = Math.min(parseInt(req.query.limit) || 50, 100);
        const skip = (page - 1) * limit;

        const where = { status };

        const [reports, total] = await Promise.all([
            prisma.report.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
                include: {
                    joke: {
                        select: {
                            id: true,
                            content: true,
                            user: {
                                select: {
                                    id: true,
                                    username: true,
                                    displayName: true
                                }
                            }
                        }
                    },
                    reporter: {
                        select: {
                            id: true,
                            username: true,
                            displayName: true
                        }
                    }
                }
            }),
            prisma.report.count({ where })
        ]);

        res.json({
            success: true,
            data: {
                reports,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    } catch (error) {
        next(error);
    }
}

export async function reviewReport(req, res, next) {
    try {
        const { id } = req.params;
        const data = reviewSchema.parse(req.body);

        const report = await prisma.report.findUnique({
            where: { id },
            include: {
                joke: {
                    include: { user: true }
                }
            }
        });

        if (!report) {
            throw new AppError("Report not found", 404);
        }

        // Update report
        await prisma.report.update({
            where: { id },
            data: {
                status: data.status,
                reviewedBy: req.user.id,
                reviewedAt: new Date(),
                moderatorNotes: data.notes
            }
        });

        // Take action if needed
        if (data.status === 'actioned' && data.action) {
            switch (data.action) {
                case 'warn_user':
                    await prisma.warning.create({
                        data: {
                            userId: report.joke.user.id,
                            reason: `Report: ${report.reason} - ${data.notes || ''}`
                        }
                    });
                    break;

                case 'delete_joke':
                    await prisma.joke.update({
                        where: { id: report.jokeId },
                        data: {
                            deletedAt: new Date(),
                            moderationNotes: data.notes
                        }
                    });
                    break;

                case 'ban_user':
                    await prisma.user.update({
                        where: { id: report.joke.user.id },
                        data: {
                            isBanned: true,
                            banReason: data.notes,
                            bannedAt: new Date()
                        }
                    });
                    break;
            }
        }

        res.json({
            success: true,
            data: {
                reportId: id,
                status: data.status,
                reviewedAt: new Date()
            }
        });
    } catch (error) {
        next(error);
    }
}
