import { Hono } from "hono";
import { cors } from "hono/cors";
import { drizzle } from "drizzle-orm/d1";
import { eq, and, desc, sql } from "drizzle-orm";
import { createAuth } from "./auth";
import {
  waitlist, activities, progress, classes, classMembers,
  assignments, blogPosts, badges, user,
} from "./database/schema";
import {
  authMiddleware, authenticatedOnly, roleRequired,
} from "./middleware/authentication";
import { rateLimit, sanitize } from "./middleware/rateLimit";
import { autumnHandler } from "autumn-js/hono";

type Bindings = { DB: D1Database };
type Variables = { user: any; session: any };

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>().basePath("api");

app.use(cors({ origin: "*", credentials: true }));

// ─── Better Auth handler ─────────────────────────────────────────────────────
app.all("/auth/*", async (c) => {
  const auth = createAuth(`${new URL(c.req.url).protocol}//${new URL(c.req.url).host}`, c.env.DB);
  return auth.handler(c.req.raw);
});

// ─── Autumn payments handler ─────────────────────────────────────────────────
app.all("/autumn/*", autumnHandler({
  identify: async (c: any) => {
    const auth = createAuth(`${new URL(c.req.url).protocol}//${new URL(c.req.url).host}`, c.env.DB);
    const session = await auth.api.getSession({ headers: c.req.raw.headers });
    if (!session) return null;
    return { customerId: session.user.id };
  },
}));

app.use("*", authMiddleware);

// ─── Ping ────────────────────────────────────────────────────────────────────
app.get("/ping", (c) => c.json({ ok: true, ts: Date.now() }));

// ─── Waitlist (rate-limited) ──────────────────────────────────────────────────
app.post("/waitlist", rateLimit(5, 60_000), async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const email = sanitize(body.email).toLowerCase();
  if (!email || !email.includes("@") || email.length > 254) {
    return c.json({ success: false, message: "Email invalid" }, 400);
  }
  const db = drizzle(c.env.DB);
  const existing = await db.select().from(waitlist).where(eq(waitlist.email, email)).limit(1);
  if (existing.length > 0) return c.json({ success: false, alreadyExists: true });
  await db.insert(waitlist).values({
    email,
    name: sanitize(body.name) || null,
    role: ["parent","teacher","other"].includes(body.role) ? body.role : "parent",
    language: body.language === "ru" ? "ru" : "ro",
  });
  return c.json({ success: true });
});

app.get("/waitlist/count", async (c) => {
  const db = drizzle(c.env.DB);
  const [res] = await db.select({ count: sql<number>`count(*)` }).from(waitlist);
  return c.json({ count: res?.count ?? 0 });
});

// ─── Me ───────────────────────────────────────────────────────────────────────
app.get("/me", authenticatedOnly, async (c) => {
  const u = c.get("user") as any;
  const db = drizzle(c.env.DB);
  const [dbUser] = await db.select().from(user).where(eq(user.id, u.id)).limit(1);
  return c.json({ user: dbUser });
});

app.patch("/me", authenticatedOnly, rateLimit(20, 60_000), async (c) => {
  const u = c.get("user") as any;
  const body = await c.req.json().catch(() => ({}));
  const db = drizzle(c.env.DB);
  const updates: any = {};
  if (body.name) updates.name = sanitize(body.name).slice(0, 80);
  if (body.childName) updates.childName = sanitize(body.childName).slice(0, 80);
  if (body.grade && [1,2,3,4].includes(Number(body.grade))) updates.grade = Number(body.grade);
  if (body.language === "ru" || body.language === "ro") updates.language = body.language;
  if (Object.keys(updates).length) {
    await db.update(user).set(updates).where(eq(user.id, u.id));
  }
  const [updated] = await db.select().from(user).where(eq(user.id, u.id)).limit(1);
  return c.json({ user: updated });
});

// ─── Activities ───────────────────────────────────────────────────────────────
app.get("/activities", async (c) => {
  const db = drizzle(c.env.DB);
  const subject = c.req.query("subject");
  const grade = c.req.query("grade");
  const type = c.req.query("type");

  let query = db.select({
    id: activities.id,
    slug: activities.slug,
    title: activities.title,
    titleRu: activities.titleRu,
    subject: activities.subject,
    grade: activities.grade,
    type: activities.type,
    difficulty: activities.difficulty,
    xpReward: activities.xpReward,
    estimatedMinutes: activities.estimatedMinutes,
    competence: activities.competence,
    isPremium: activities.isPremium,
  }).from(activities).where(eq(activities.isPublished, true)).$dynamic();

  const results = await query.orderBy(activities.grade, activities.subject);
  let filtered = results;
  if (subject) filtered = filtered.filter(a => a.subject === subject);
  if (grade) filtered = filtered.filter(a => a.grade === Number(grade));
  if (type) filtered = filtered.filter(a => a.type === type);

  return c.json({ activities: filtered });
});

app.get("/activities/:slug", async (c) => {
  const db = drizzle(c.env.DB);
  const [activity] = await db.select().from(activities)
    .where(and(eq(activities.slug, c.req.param("slug")), eq(activities.isPublished, true)))
    .limit(1);
  if (!activity) return c.json({ message: "Nu a fost găsit" }, 404);

  // Premium check
  const u = c.get("user") as any;
  if (activity.isPremium && (!u || u.subscriptionPlan === "free")) {
    return c.json({ message: "Abonament necesar", premium: true }, 403);
  }

  const parsed = { ...activity, questions: JSON.parse(activity.questionsJson || "[]") };
  return c.json({ activity: parsed });
});

// ─── Progress ─────────────────────────────────────────────────────────────────
app.get("/progress", authenticatedOnly, async (c) => {
  const u = c.get("user") as any;
  const db = drizzle(c.env.DB);
  const rows = await db.select({
    activityId: progress.activityId,
    score: progress.score,
    stars: progress.stars,
    completedAt: progress.completedAt,
    timeSeconds: progress.timeSeconds,
    slug: activities.slug,
    title: activities.title,
    subject: activities.subject,
    grade: activities.grade,
    type: activities.type,
  })
    .from(progress)
    .leftJoin(activities, eq(progress.activityId, activities.id))
    .where(eq(progress.userId, u.id))
    .orderBy(desc(progress.completedAt))
    .limit(100);
  return c.json({ progress: rows });
});

app.post("/progress", authenticatedOnly, rateLimit(60, 60_000), async (c) => {
  const u = c.get("user") as any;
  const body = await c.req.json().catch(() => ({}));
  const { activityId, score, stars, timeSeconds, wrongAnswers } = body;

  if (!activityId || score === undefined) return c.json({ message: "Date invalide" }, 400);
  const s = Math.max(0, Math.min(100, Number(score)));
  const st = Math.max(0, Math.min(5, Number(stars)));

  const db = drizzle(c.env.DB);
  const [act] = await db.select().from(activities).where(eq(activities.id, activityId)).limit(1);
  if (!act) return c.json({ message: "Activitate inexistentă" }, 404);

  await db.insert(progress).values({
    userId: u.id, activityId, score: s, stars: st,
    timeSeconds: timeSeconds || null, wrongAnswers: wrongAnswers || 0,
  });

  // Award XP
  const xpGain = Math.floor((s / 100) * (act.xpReward || 10));
  await db.update(user).set({ xp: sql`${user.xp} + ${xpGain}` }).where(eq(user.id, u.id));

  // Check badges
  await checkAndAwardBadges(db, u.id);

  return c.json({ success: true, xpGained: xpGain });
});

async function checkAndAwardBadges(db: any, userId: string) {
  const existingBadges = await db.select().from(badges).where(eq(badges.userId, userId));
  const badgeTypes = existingBadges.map((b: any) => b.badgeType);
  const userProgress = await db.select().from(progress).where(eq(progress.userId, userId));

  const toAward: string[] = [];
  if (!badgeTypes.includes("first_activity") && userProgress.length >= 1) toAward.push("first_activity");
  if (!badgeTypes.includes("five_activities") && userProgress.length >= 5) toAward.push("five_activities");
  if (!badgeTypes.includes("ten_activities") && userProgress.length >= 10) toAward.push("ten_activities");
  const perfect = userProgress.filter((p: any) => p.score === 100);
  if (!badgeTypes.includes("first_perfect") && perfect.length >= 1) toAward.push("first_perfect");

  for (const badgeType of toAward) {
    await db.insert(badges).values({ userId, badgeType }).catch(() => {});
  }
}

// ─── Badges ───────────────────────────────────────────────────────────────────
app.get("/badges", authenticatedOnly, async (c) => {
  const u = c.get("user") as any;
  const db = drizzle(c.env.DB);
  const rows = await db.select().from(badges).where(eq(badges.userId, u.id));
  return c.json({ badges: rows });
});

// ─── Classes ──────────────────────────────────────────────────────────────────
app.get("/classes", authenticatedOnly, async (c) => {
  const u = c.get("user") as any;
  const db = drizzle(c.env.DB);
  if (u.role === "teacher") {
    const rows = await db.select().from(classes).where(eq(classes.teacherId, u.id));
    return c.json({ classes: rows });
  }
  // For parent/child — their joined classes
  const memberships = await db.select({ classId: classMembers.classId })
    .from(classMembers).where(eq(classMembers.userId, u.id));
  if (!memberships.length) return c.json({ classes: [] });
  const classIds = memberships.map((m: any) => m.classId);
  const rows = await db.select().from(classes).where(
    sql`${classes.id} IN (${classIds.join(",")})`
  );
  return c.json({ classes: rows });
});

app.post("/classes", authenticatedOnly, roleRequired(["teacher"]), rateLimit(10, 60_000), async (c) => {
  const u = c.get("user") as any;
  const body = await c.req.json().catch(() => ({}));
  const name = sanitize(body.name).slice(0, 80);
  const grade = [1,2,3,4].includes(Number(body.grade)) ? Number(body.grade) : 1;
  if (!name) return c.json({ message: "Nume lipsă" }, 400);

  const code = Math.random().toString(36).substring(2, 8).toUpperCase();
  const db = drizzle(c.env.DB);
  const [cls] = await db.insert(classes).values({ code, teacherId: u.id, name, grade }).returning();
  return c.json({ class: cls });
});

app.post("/classes/join", authenticatedOnly, rateLimit(10, 60_000), async (c) => {
  const u = c.get("user") as any;
  const body = await c.req.json().catch(() => ({}));
  const code = sanitize(body.code).toUpperCase().slice(0, 10);
  if (!code) return c.json({ message: "Cod lipsă" }, 400);

  const db = drizzle(c.env.DB);
  const [cls] = await db.select().from(classes).where(eq(classes.code, code)).limit(1);
  if (!cls) return c.json({ message: "Clasă inexistentă" }, 404);

  const already = await db.select().from(classMembers)
    .where(and(eq(classMembers.classId, cls.id), eq(classMembers.userId, u.id))).limit(1);
  if (already.length) return c.json({ message: "Ești deja în această clasă" }, 400);

  await db.insert(classMembers).values({ classId: cls.id, userId: u.id });
  return c.json({ success: true, class: cls });
});

app.get("/classes/:id/members", authenticatedOnly, async (c) => {
  const u = c.get("user") as any;
  const classId = Number(c.req.param("id"));
  const db = drizzle(c.env.DB);

  const [cls] = await db.select().from(classes).where(eq(classes.id, classId)).limit(1);
  if (!cls) return c.json({ message: "Clasă inexistentă" }, 404);
  if (cls.teacherId !== u.id && u.role !== "admin") return c.json({ message: "Acces interzis" }, 403);

  const members = await db.select({
    userId: classMembers.userId,
    joinedAt: classMembers.joinedAt,
    name: user.name,
    email: user.email,
    grade: user.grade,
    xp: user.xp,
    streak: user.streak,
  }).from(classMembers)
    .leftJoin(user, eq(classMembers.userId, user.id))
    .where(eq(classMembers.classId, classId));

  return c.json({ members });
});

// ─── Assignments ──────────────────────────────────────────────────────────────
app.get("/assignments", authenticatedOnly, async (c) => {
  const u = c.get("user") as any;
  const db = drizzle(c.env.DB);

  if (u.role === "teacher") {
    const rows = await db.select({
      id: assignments.id,
      classId: assignments.classId,
      activityId: assignments.activityId,
      dueDate: assignments.dueDate,
      createdAt: assignments.createdAt,
      activityTitle: activities.title,
      activitySubject: activities.subject,
      activityType: activities.type,
    }).from(assignments)
      .leftJoin(activities, eq(assignments.activityId, activities.id))
      .where(eq(assignments.teacherId, u.id))
      .orderBy(desc(assignments.createdAt));
    return c.json({ assignments: rows });
  }

  // For student — find their classes, then assignments
  const memberships = await db.select({ classId: classMembers.classId })
    .from(classMembers).where(eq(classMembers.userId, u.id));
  if (!memberships.length) return c.json({ assignments: [] });
  const classIds = memberships.map((m: any) => m.classId);

  const rows = await db.select({
    id: assignments.id,
    classId: assignments.classId,
    activityId: assignments.activityId,
    dueDate: assignments.dueDate,
    activityTitle: activities.title,
    activitySlug: activities.slug,
    activitySubject: activities.subject,
    activityType: activities.type,
  }).from(assignments)
    .leftJoin(activities, eq(assignments.activityId, activities.id))
    .where(sql`${assignments.classId} IN (${classIds.join(",")})`);

  return c.json({ assignments: rows });
});

app.post("/assignments", authenticatedOnly, roleRequired(["teacher"]), rateLimit(20, 60_000), async (c) => {
  const u = c.get("user") as any;
  const body = await c.req.json().catch(() => ({}));
  const { classId, activityId, dueDate } = body;
  if (!classId || !activityId) return c.json({ message: "Date lipsă" }, 400);

  const db = drizzle(c.env.DB);
  const [cls] = await db.select().from(classes).where(
    and(eq(classes.id, Number(classId)), eq(classes.teacherId, u.id))
  ).limit(1);
  if (!cls) return c.json({ message: "Clasă inexistentă sau acces interzis" }, 403);

  const [asgn] = await db.insert(assignments).values({
    classId: Number(classId),
    activityId: Number(activityId),
    teacherId: u.id,
    dueDate: dueDate ? new Date(dueDate) : null,
  }).returning();
  return c.json({ assignment: asgn });
});

// ─── Blog ─────────────────────────────────────────────────────────────────────
app.get("/blog", async (c) => {
  const db = drizzle(c.env.DB);
  const posts = await db.select({
    id: blogPosts.id, slug: blogPosts.slug,
    title: blogPosts.title, titleRu: blogPosts.titleRu,
    excerpt: blogPosts.excerpt, excerptRu: blogPosts.excerptRu,
    category: blogPosts.category, coverEmoji: blogPosts.coverEmoji,
    readMinutes: blogPosts.readMinutes, createdAt: blogPosts.createdAt,
  }).from(blogPosts).where(eq(blogPosts.isPublished, true))
    .orderBy(desc(blogPosts.createdAt));
  return c.json({ posts });
});

app.get("/blog/:slug", async (c) => {
  const db = drizzle(c.env.DB);
  const [post] = await db.select().from(blogPosts)
    .where(and(eq(blogPosts.slug, c.req.param("slug")), eq(blogPosts.isPublished, true)))
    .limit(1);
  if (!post) return c.json({ message: "Articol negăsit" }, 404);
  return c.json({ post });
});

// ─── Admin ───────────────────────────────────────────────────────────────────
app.get("/admin/stats", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const db = drizzle(c.env.DB);
  const [users] = await db.select({ count: sql<number>`count(*)` }).from(user);
  const [wl] = await db.select({ count: sql<number>`count(*)` }).from(waitlist);
  const [acts] = await db.select({ count: sql<number>`count(*)` }).from(activities);
  const [progs] = await db.select({ count: sql<number>`count(*)` }).from(progress);
  return c.json({
    stats: {
      users: users.count, waitlist: wl.count,
      activities: acts.count, completions: progs.count,
    }
  });
});

app.get("/admin/users", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const db = drizzle(c.env.DB);
  const users = await db.select({
    id: user.id, name: user.name, email: user.email,
    role: user.role, subscriptionPlan: user.subscriptionPlan,
    xp: user.xp, streak: user.streak, createdAt: user.createdAt,
  }).from(user).orderBy(desc(user.createdAt)).limit(100);
  return c.json({ users });
});

app.patch("/admin/users/:id", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const db = drizzle(c.env.DB);
  const body = await c.req.json().catch(() => ({}));
  const updates: any = {};
  if (body.role && ["child","parent","teacher","admin"].includes(body.role)) updates.role = body.role;
  if (body.subscriptionPlan && ["free","mini","full","annual"].includes(body.subscriptionPlan)) updates.subscriptionPlan = body.subscriptionPlan;
  if (Object.keys(updates).length) {
    await db.update(user).set(updates).where(eq(user.id, c.req.param("id")));
  }
  return c.json({ success: true });
});

app.get("/admin/activities", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const db = drizzle(c.env.DB);
  const acts = await db.select().from(activities).orderBy(activities.grade, activities.subject);
  return c.json({ activities: acts });
});

app.post("/admin/activities", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const db = drizzle(c.env.DB);
  const [act] = await db.insert(activities).values({
    slug: sanitize(body.slug),
    title: sanitize(body.title),
    titleRu: body.titleRu ? sanitize(body.titleRu) : null,
    subject: sanitize(body.subject),
    grade: Number(body.grade) || 1,
    type: sanitize(body.type),
    difficulty: Number(body.difficulty) || 1,
    xpReward: Number(body.xpReward) || 10,
    estimatedMinutes: Number(body.estimatedMinutes) || 5,
    questionsJson: JSON.stringify(body.questions || []),
    competence: body.competence ? sanitize(body.competence) : null,
    isPremium: Boolean(body.isPremium),
  }).returning();
  return c.json({ activity: act });
});

app.patch("/admin/activities/:id", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const db = drizzle(c.env.DB);
  const updates: any = {};
  if (body.title) updates.title = sanitize(body.title);
  if (body.titleRu) updates.titleRu = sanitize(body.titleRu);
  if (body.isPublished !== undefined) updates.isPublished = Boolean(body.isPublished);
  if (body.isPremium !== undefined) updates.isPremium = Boolean(body.isPremium);
  if (body.questions) updates.questionsJson = JSON.stringify(body.questions);
  await db.update(activities).set(updates).where(eq(activities.id, Number(c.req.param("id"))));
  return c.json({ success: true });
});

app.get("/admin/blog", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const db = drizzle(c.env.DB);
  const posts = await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  return c.json({ posts });
});

app.post("/admin/blog", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const db = drizzle(c.env.DB);
  const [post] = await db.insert(blogPosts).values({
    slug: sanitize(body.slug),
    title: sanitize(body.title),
    titleRu: body.titleRu ? sanitize(body.titleRu) : null,
    excerpt: body.excerpt ? sanitize(body.excerpt) : null,
    excerptRu: body.excerptRu ? sanitize(body.excerptRu) : null,
    content: body.content || "",
    contentRu: body.contentRu || "",
    category: body.category ? sanitize(body.category) : null,
    coverEmoji: body.coverEmoji || "📚",
    readMinutes: Number(body.readMinutes) || 3,
    isPublished: Boolean(body.isPublished),
  }).returning();
  return c.json({ post });
});

app.patch("/admin/blog/:id", authenticatedOnly, roleRequired(["admin"]), async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const db = drizzle(c.env.DB);
  const updates: any = {};
  if (body.title) updates.title = sanitize(body.title);
  if (body.content) updates.content = body.content;
  if (body.contentRu) updates.contentRu = body.contentRu;
  if (body.isPublished !== undefined) updates.isPublished = Boolean(body.isPublished);
  await db.update(blogPosts).set(updates).where(eq(blogPosts.id, Number(c.req.param("id"))));
  return c.json({ success: true });
});

export default app;
