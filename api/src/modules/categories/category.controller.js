import prisma from "../../config/db.js";

export async function getCategories(req, res, next) {
    try {
        const categories = await prisma.category.findMany({
            where: { isActive: true },
            orderBy: { displayOrder: 'asc' },
            select: {
                id: true,
                name: true,
                slug: true,
                description: true,
                icon: true,
                _count: {
                    select: { jokes: true }
                }
            }
        });

        const formatted = categories.map(cat => ({
            id: cat.id,
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            icon: cat.icon,
            jokeCount: cat._count.jokes
        }));

        res.json({
            success: true,
            data: { categories: formatted }
        });
    } catch (error) {
        next(error);
    }
}
