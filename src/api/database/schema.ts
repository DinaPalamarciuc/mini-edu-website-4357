import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Re-export auth schema
export * from "./auth-schema";

// ─── Waitlist ───────────────────────────────────────────────────────────────
export const waitlist = sqliteTable("waitlist", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  name: text("name"),
  role: text("role").default("parent"),
  language: text("language").default("ro"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Activities (games) ─────────────────────────────────────────────────────
export const activities = sqliteTable("activities", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  titleRu: text("title_ru"),
  subject: text("subject").notNull(), // math, romanian, science, english
  grade: integer("grade").notNull(),  // 1-4
  type: text("type").notNull(),       // quiz, matching, fill, truefalse, sequence, memory
  difficulty: integer("difficulty").default(1), // 1-3
  xpReward: integer("xp_reward").default(10),
  estimatedMinutes: integer("estimated_minutes").default(5),
  questionsJson: text("questions_json").notNull(), // JSON array of questions
  competence: text("competence"),     // e.g. "Adunare fara trecere 0-30"
  tags: text("tags"),                 // JSON array
  isPublished: integer("is_published", { mode: "boolean" }).default(true),
  isPremium: integer("is_premium", { mode: "boolean" }).default(false),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Progress ────────────────────────────────────────────────────────────────
export const progress = sqliteTable("progress", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id").notNull(),
  activityId: integer("activity_id").notNull(),
  score: integer("score").notNull(),        // 0-100
  stars: integer("stars").notNull(),         // 0-5
  completedAt: integer("completed_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  timeSeconds: integer("time_seconds"),
  wrongAnswers: integer("wrong_answers").default(0),
});

// ─── Classes ─────────────────────────────────────────────────────────────────
export const classes = sqliteTable("classes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),   // 6-char code
  teacherId: text("teacher_id").notNull(),
  name: text("name").notNull(),
  grade: integer("grade").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Class Members ────────────────────────────────────────────────────────────
export const classMembers = sqliteTable("class_members", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  classId: integer("class_id").notNull(),
  userId: text("user_id").notNull(),
  joinedAt: integer("joined_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Assignments ─────────────────────────────────────────────────────────────
export const assignments = sqliteTable("assignments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  classId: integer("class_id").notNull(),
  activityId: integer("activity_id").notNull(),
  teacherId: text("teacher_id").notNull(),
  dueDate: integer("due_date", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Blog Posts ───────────────────────────────────────────────────────────────
export const blogPosts = sqliteTable("blog_posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  titleRu: text("title_ru"),
  excerpt: text("excerpt"),
  excerptRu: text("excerpt_ru"),
  content: text("content").notNull(),
  contentRu: text("content_ru"),
  category: text("category"),         // tips, curriculum, news
  coverEmoji: text("cover_emoji").default("📚"),
  isPublished: integer("is_published", { mode: "boolean" }).default(true),
  readMinutes: integer("read_minutes").default(3),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Badges ───────────────────────────────────────────────────────────────────
export const badges = sqliteTable("badges", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id").notNull(),
  badgeType: text("badge_type").notNull(), // first_activity, streak_7, expert_math, etc.
  earnedAt: integer("earned_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
