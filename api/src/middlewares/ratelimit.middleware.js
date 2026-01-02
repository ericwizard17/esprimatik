import redis from "../config/redis.js";

export async function rateLimiter(req, res, next) {
    try {
        const key = `rate:${req.ip}`;
        const count = await redis.incr(key);

        if (count === 1) {
            await redis.expire(key, 60); // 1 minute window
        }

        // 100 requests per minute per IP
        if (count > 100) {
            return res.status(429).json({
                error: "Too many requests. Please try again later.",
                retryAfter: await redis.ttl(key)
            });
        }

        // Set rate limit headers
        res.setHeader("X-RateLimit-Limit", "100");
        res.setHeader("X-RateLimit-Remaining", Math.max(0, 100 - count));
        res.setHeader("X-RateLimit-Reset", Date.now() + (await redis.ttl(key) * 1000));

        next();
    } catch (error) {
        console.error("Rate limiter error:", error);
        // Don't block request if Redis fails
        next();
    }
}

export function strictRateLimit(maxRequests, windowSeconds) {
    return async (req, res, next) => {
        try {
            const userId = req.user?.id || req.ip;
            const key = `strict-rate:${req.path}:${userId}`;
            const count = await redis.incr(key);

            if (count === 1) {
                await redis.expire(key, windowSeconds);
            }

            if (count > maxRequests) {
                return res.status(429).json({
                    error: `Rate limit exceeded. Max ${maxRequests} requests per ${windowSeconds} seconds.`,
                    retryAfter: await redis.ttl(key)
                });
            }

            next();
        } catch (error) {
            console.error("Strict rate limiter error:", error);
            next();
        }
    };
}
