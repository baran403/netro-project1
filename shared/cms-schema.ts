import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enhanced Pages table for CMS
export const pages = pgTable("pages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  pageType: text("page_type").notNull(), // 'anasayfa' | 'kurumsal' | 'faaliyet-alanlari' | 'projeler' | 'referanslar' | 'haberler' | 'iletisim'
  sections: json("sections").$type<Array<{
    type: string;
    order: number;
    content: any;
  }>>().default([]),
  meta: json("meta").$type<{
    title?: string;
    description?: string;
    ogImage?: string;
  }>().default({}),
  locale: text("locale").notNull().default("tr"), // 'tr' | 'en'
  status: text("status").notNull().default("draft"), // 'draft' | 'scheduled' | 'published' | 'archived'
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

// Enhanced Projects table
export const projectsEnhanced = pgTable("projects_enhanced", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  summary: text("summary"),
  description: text("description").notNull(),
  category: text("category").notNull(), // 'konut' | 'ticari' | 'altyapi' | 'diğer'
  location: text("location").notNull(),
  client: text("client"),
  projectStatus: text("project_status").notNull(), // 'devam' | 'tamamlandi'
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  coverImage: text("cover_image"),
  gallery: json("gallery").$type<string[]>().default([]),
  tags: json("tags").$type<string[]>().default([]),
  area: text("area"),
  featured: boolean("featured").default(false),
  meta: json("meta").$type<{
    title?: string;
    description?: string;
    ogImage?: string;
  }>().default({}),
  locale: text("locale").notNull().default("tr"),
  status: text("status").notNull().default("draft"),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

// Enhanced News table
export const newsEnhanced = pgTable("news_enhanced", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  coverImage: text("cover_image"),
  category: text("category"),
  tags: json("tags").$type<string[]>().default([]),
  meta: json("meta").$type<{
    title?: string;
    description?: string;
    ogImage?: string;
  }>().default({}),
  locale: text("locale").notNull().default("tr"),
  status: text("status").notNull().default("draft"),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

// Services table (Faaliyet Alanları)
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  iconOrImage: text("icon_or_image"),
  order: integer("order").default(0),
  meta: json("meta").$type<{
    title?: string;
    description?: string;
    ogImage?: string;
  }>().default({}),
  locale: text("locale").notNull().default("tr"),
  status: text("status").notNull().default("draft"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

// Enhanced References
export const referencesEnhanced = pgTable("references_enhanced", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  sector: text("sector").notNull(),
  logo: text("logo"),
  quote: text("quote"),
  website: text("website"),
  order: integer("order").default(0),
  locale: text("locale").notNull().default("tr"),
  status: text("status").notNull().default("published"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

// Enhanced Media Library
export const mediaLibrary = pgTable("media_library", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileName: text("file_name").notNull(),
  originalName: text("original_name").notNull(),
  url: text("url").notNull(),
  webpUrl: text("webp_url"),
  thumbnails: json("thumbnails").$type<{
    sm?: string;
    md?: string;
    lg?: string;
  }>().default({}),
  alt: text("alt"),
  width: integer("width"),
  height: integer("height"),
  sizeKB: integer("size_kb"),
  mimeType: text("mime_type").notNull(),
  focalPoint: json("focal_point").$type<{ x: number; y: number }>(),
  tags: json("tags").$type<string[]>().default([]),
  usedIn: json("used_in").$type<string[]>().default([]),
  createdAt: timestamp("created_at").default(sql`now()`)
});

// Site Settings
export const siteSettings = pgTable("site_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: json("value").notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`)
});

// Content Revisions for versioning
export const contentRevisions = pgTable("content_revisions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contentType: text("content_type").notNull(), // 'page', 'project', 'news', 'service'
  contentId: varchar("content_id").notNull(),
  data: json("data").notNull(), // Complete content snapshot
  userId: varchar("user_id").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`)
});

// Activity Log
export const activityLog = pgTable("activity_log", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  action: text("action").notNull(), // 'create', 'update', 'delete', 'publish', 'archive'
  contentType: text("content_type").notNull(),
  contentId: varchar("content_id"),
  description: text("description"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").default(sql`now()`)
});

// User Roles and Permissions
export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("editor"), // 'admin', 'editor', 'media_manager', 'viewer'
  firstName: text("first_name"),
  lastName: text("last_name"),
  isActive: boolean("is_active").default(true),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").default(sql`now()`)
});

// Zod schemas for validation
export const insertPageSchema = createInsertSchema(pages, {
  title: z.string().min(3).max(120),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  pageType: z.enum(["anasayfa", "kurumsal", "faaliyet-alanlari", "projeler", "referanslar", "haberler", "iletisim"]),
  locale: z.enum(["tr", "en"]),
  status: z.enum(["draft", "scheduled", "published", "archived"]),
  meta: z.object({
    title: z.string().max(60).optional(),
    description: z.string().max(160).optional(),
    ogImage: z.string().optional()
  }).optional()
});

export const insertProjectEnhancedSchema = createInsertSchema(projectsEnhanced, {
  title: z.string().min(3).max(120),
  summary: z.string().max(280).optional(),
  category: z.enum(["konut", "ticari", "altyapi", "diğer"]),
  projectStatus: z.enum(["devam", "tamamlandi"]),
  gallery: z.array(z.string()).max(20)
});

export const insertNewsEnhancedSchema = createInsertSchema(newsEnhanced, {
  title: z.string().min(3).max(120),
  excerpt: z.string().max(280),
  locale: z.enum(["tr", "en"]),
  status: z.enum(["draft", "scheduled", "published", "archived"])
});

export const insertServiceSchema = createInsertSchema(services, {
  title: z.string().min(3).max(120),
  excerpt: z.string().max(280).optional()
});

export const insertReferenceEnhancedSchema = createInsertSchema(referencesEnhanced);

export const insertMediaSchema = createInsertSchema(mediaLibrary);

export const insertAdminUserSchema = createInsertSchema(adminUsers, {
  username: z.string().min(3).max(50),
  email: z.string().email(),
  role: z.enum(["admin", "editor", "media_manager", "viewer"])
});

// Type exports
export type Page = typeof pages.$inferSelect;
export type InsertPage = z.infer<typeof insertPageSchema>;

export type ProjectEnhanced = typeof projectsEnhanced.$inferSelect;
export type InsertProjectEnhanced = z.infer<typeof insertProjectEnhancedSchema>;

export type NewsEnhanced = typeof newsEnhanced.$inferSelect;
export type InsertNewsEnhanced = z.infer<typeof insertNewsEnhancedSchema>;

export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;

export type ReferenceEnhanced = typeof referencesEnhanced.$inferSelect;
export type InsertReferenceEnhanced = z.infer<typeof insertReferenceEnhancedSchema>;

export type MediaLibraryItem = typeof mediaLibrary.$inferSelect;
export type InsertMediaLibraryItem = z.infer<typeof insertMediaSchema>;

export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;

export type ContentRevision = typeof contentRevisions.$inferSelect;
export type ActivityLogEntry = typeof activityLog.$inferSelect;