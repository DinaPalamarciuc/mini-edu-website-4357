import { createMiddleware } from "hono/factory";

// Simple in-memory rate limiter (resets per worker instance)
const store = new Map<string, { count: number; resetAt: number }>();

export const rateLimit = (maxRequests: number, windowMs: number) =>
  createMiddleware(async (c, next) => {
    const ip =
      c.req.header("cf-connecting-ip") ||
      c.req.header("x-forwarded-for") ||
      "unknown";
    const key = `${ip}:${c.req.path}`;
    const now = Date.now();

    const entry = store.get(key);
    if (!entry || entry.resetAt < now) {
      store.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (entry.count >= maxRequests) {
      return c.json(
        { message: "Prea multe cereri. Încearcă din nou mai târziu." },
        429
      );
    }

    entry.count++;
    return next();
  });

// Sanitize string input — strip HTML tags & trim
export const sanitize = (value: unknown): string => {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, "").trim().slice(0, 1000);
};
