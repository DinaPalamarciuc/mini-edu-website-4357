import { env } from "cloudflare:workers";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./database/schema";
import { autumn } from "autumn-js/better-auth";

const getDb = (db: D1Database) => drizzle(db, { schema });

export const createAuth = (baseURL: string, db: D1Database) =>
  betterAuth({
    database: drizzleAdapter(getDb(db), {
      provider: "sqlite",
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },
    socialProviders: {
      google: {
        clientId: (env as any).GOOGLE_CLIENT_ID || "",
        clientSecret: (env as any).GOOGLE_CLIENT_SECRET || "",
      },
    },
    plugins: [autumn()],
    secret: env.BETTER_AUTH_SECRET,
    baseURL,
    trustedOrigins: async (request) => {
      const origin = request?.headers.get("origin");
      if (origin) return [origin];
      return [];
    },
    user: {
      additionalFields: {
        role: {
          type: "string",
          defaultValue: "parent",
          required: false,
        },
        childName: {
          type: "string",
          required: false,
        },
        grade: {
          type: "number",
          required: false,
        },
        classCode: {
          type: "string",
          required: false,
        },
        language: {
          type: "string",
          defaultValue: "ro",
          required: false,
        },
        subscriptionPlan: {
          type: "string",
          defaultValue: "free",
          required: false,
        },
        xp: {
          type: "number",
          defaultValue: 0,
          required: false,
        },
        streak: {
          type: "number",
          defaultValue: 0,
          required: false,
        },
      },
    },
  });

// Static export for CLI schema generation
export const auth = createAuth(
  "https://localhost:7071",
  {} as D1Database
);
