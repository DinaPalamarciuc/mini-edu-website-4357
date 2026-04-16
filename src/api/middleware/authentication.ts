import { createMiddleware } from "hono/factory";
import { createAuth } from "../auth";

const getBaseURL = (request: Request) => {
  const url = new URL(request.url);
  return `${url.protocol}//${url.host}`;
};

export const authMiddleware = createMiddleware(async (c, next) => {
  const auth = createAuth(getBaseURL(c.req.raw), c.env.DB);
  const session = await auth.api.getSession({ headers: c.req.raw.headers });
  if (!session) {
    c.set("user", null);
    c.set("session", null);
    return next();
  }
  c.set("user", session.user);
  c.set("session", session.session);
  return next();
});

export const authenticatedOnly = createMiddleware(async (c, next) => {
  const session = c.get("session");
  if (!session) {
    return c.json({ message: "Autentificare necesară" }, 401);
  }
  return next();
});

export const roleRequired = (roles: string[]) =>
  createMiddleware(async (c, next) => {
    const user = c.get("user") as any;
    if (!user || !roles.includes(user.role)) {
      return c.json({ message: "Acces interzis" }, 403);
    }
    return next();
  });
