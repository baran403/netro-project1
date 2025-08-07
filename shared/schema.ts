import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  category: text("category").notNull(), // 'ongoing' | 'completed'
  projectType: text("project_type").notNull(), // 'residential' | 'industrial' | 'commercial'
  images: json("images").$type<string[]>().default([]),
  completionDate: text("completion_date"),
  area: text("area"),
  client: text("client"),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const news = pgTable("news", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  image: text("image"),
  publishedAt: timestamp("published_at").default(sql`now()`),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

// References page configuration and content
export const referencesConfig = pgTable("references_config", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pageTitle: text("page_title").notNull().default("Referanslarımız"),
  pageIntro: text("page_intro").notNull().default("Türkiye'nin önde gelen kuruluşları bizimle çalışmayı tercih ediyor"),
  layoutType: text("layout_type").notNull().default("grid"), // 'grid' | 'slider'
  sliderAutoplay: boolean("slider_autoplay").default(false),
  sliderSpeed: text("slider_speed").default("3000"), // milliseconds
  ctaButtonText: text("cta_button_text").notNull().default("Teklif İsteyin"),
  ctaButtonUrl: text("cta_button_url").notNull().default("/iletisim"),
  ctaButtonStyle: text("cta_button_style").default("primary"), // 'primary' | 'secondary' | 'outline'
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

// Reference cards/items
export const referenceCards = pgTable("reference_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  image: text("image"), // URL or path to image
  imageAlt: text("image_alt"),
  linkUrl: text("link_url"),
  category: text("category").notNull(), // 'testimonial' | 'client' | 'certificate' | 'achievement'
  isActive: boolean("is_active").default(true),
  sortOrder: text("sort_order").default("0"),
  metadata: json("metadata").$type<{
    company?: string;
    position?: string;
    rating?: number;
    value?: string;
    icon?: string;
    color?: string;
  }>(),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});

export const insertNewsSchema = createInsertSchema(news).omit({
  id: true,
  createdAt: true,
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true,
});

export const insertReferencesConfigSchema = createInsertSchema(referencesConfig).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertReferenceCardSchema = createInsertSchema(referenceCards).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type News = typeof news.$inferSelect;
export type InsertNews = z.infer<typeof insertNewsSchema>;
export type Contact = typeof contacts.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type ReferencesConfig = typeof referencesConfig.$inferSelect;
export type InsertReferencesConfig = z.infer<typeof insertReferencesConfigSchema>;
export type ReferenceCard = typeof referenceCards.$inferSelect;
export type InsertReferenceCard = z.infer<typeof insertReferenceCardSchema>;

// Admin authentication
export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

// Site content management for all pages
export const siteContent = pgTable("site_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pageKey: text("page_key").notNull().unique(), // 'home', 'about', 'services', etc.
  content: json("content").$type<{
    meta?: {
      title?: string;
      description?: string;
    };
    hero?: {
      title?: string;
      subtitle?: string;
      backgroundImage?: string;
      ctaText?: string;
      ctaLink?: string;
    };
    sections?: Array<{
      id: string;
      type: string;
      title?: string;
      content?: string;
      image?: string;
      imageAlt?: string;
      items?: Array<any>;
      settings?: Record<string, any>;
    }>;
  }>().notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

// Media uploads management
export const mediaUploads = pgTable("media_uploads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileName: text("file_name").notNull(),
  filePath: text("file_path").notNull(),
  fileType: text("file_type").notNull(),
  fileSize: text("file_size"),
  altText: text("alt_text"),
  pageKey: text("page_key"),
  usageContext: text("usage_context"),
  uploadedAt: timestamp("uploaded_at").default(sql`now()`),
});

// Admin sessions for authentication
export const adminSessions = pgTable("admin_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  adminId: varchar("admin_id").notNull(),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

// Insert schemas
export const insertAdminUserSchema = createInsertSchema(adminUsers).omit({
  id: true,
  createdAt: true,
});

export const insertSiteContentSchema = createInsertSchema(siteContent).omit({
  id: true,
  updatedAt: true,
});

export const insertMediaUploadSchema = createInsertSchema(mediaUploads).omit({
  id: true,
  uploadedAt: true,
});

export const insertAdminSessionSchema = createInsertSchema(adminSessions).omit({
  id: true,
  createdAt: true,
});

// Keep existing user schema for compatibility
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// Types
export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type SiteContent = typeof siteContent.$inferSelect;
export type InsertSiteContent = z.infer<typeof insertSiteContentSchema>;
export type MediaUpload = typeof mediaUploads.$inferSelect;
export type InsertMediaUpload = z.infer<typeof insertMediaUploadSchema>;
export type AdminSession = typeof adminSessions.$inferSelect;
export type InsertAdminSession = z.infer<typeof insertAdminSessionSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
