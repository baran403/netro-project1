import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertReferencesConfigSchema, insertReferenceCardSchema, insertSiteContentSchema } from "@shared/schema";
import { z } from "zod";
import { authenticateAdmin, requireAuth, logoutAdmin, initializeAdminUser } from "./auth";
import { registerCMSRoutes } from "./cms-routes";
import multer from "multer";
import path from "path";

// File upload setup
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
  }),
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize admin user on server start
  await initializeAdminUser();
  
  // Register comprehensive CMS routes
  registerCMSRoutes(app);
  // Projects API
  app.get("/api/projects", async (req, res) => {
    try {
      const { category } = req.query;
      let projects;
      
      if (category && typeof category === 'string') {
        projects = await storage.getProjectsByCategory(category);
      } else {
        projects = await storage.getProjects();
      }
      
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/featured", async (req, res) => {
    try {
      const projects = await storage.getFeaturedProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured projects" });
    }
  });

  app.get("/api/projects/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const project = await storage.getProjectBySlug(slug);
      
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  // News API
  app.get("/api/news", async (req, res) => {
    try {
      const news = await storage.getNews();
      res.json(news);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch news" });
    }
  });

  app.get("/api/news/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const newsItem = await storage.getNewsBySlug(slug);
      
      if (!newsItem) {
        return res.status(404).json({ message: "News article not found" });
      }
      
      res.json(newsItem);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch news article" });
    }
  });

  // Contact API
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.status(201).json({ message: "Message sent successfully", contact });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid form data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  // References Admin API
  app.get("/api/admin/references/config", async (req, res) => {
    try {
      const config = await storage.getReferencesConfig();
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch references configuration" });
    }
  });

  app.put("/api/admin/references/config", async (req, res) => {
    try {
      const configData = insertReferencesConfigSchema.parse(req.body);
      const config = await storage.updateReferencesConfig(configData);
      res.json({ message: "Configuration updated successfully", config });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid configuration data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update configuration" });
    }
  });

  app.get("/api/admin/references/cards", async (req, res) => {
    try {
      const { category } = req.query;
      let cards;
      
      if (category && typeof category === 'string') {
        cards = await storage.getReferenceCardsByCategory(category);
      } else {
        cards = await storage.getReferenceCards();
      }
      
      res.json(cards);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reference cards" });
    }
  });

  app.post("/api/admin/references/cards", async (req, res) => {
    try {
      const cardData = insertReferenceCardSchema.parse(req.body);
      const card = await storage.createReferenceCard(cardData);
      res.status(201).json({ message: "Reference card created successfully", card });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid card data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create reference card" });
    }
  });

  app.put("/api/admin/references/cards/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const cardData = insertReferenceCardSchema.partial().parse(req.body);
      const card = await storage.updateReferenceCard(id, cardData);
      
      if (!card) {
        return res.status(404).json({ message: "Reference card not found" });
      }
      
      res.json({ message: "Reference card updated successfully", card });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid card data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update reference card" });
    }
  });

  app.delete("/api/admin/references/cards/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteReferenceCard(id);
      
      if (!success) {
        return res.status(404).json({ message: "Reference card not found" });
      }
      
      res.json({ message: "Reference card deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete reference card" });
    }
  });

  app.post("/api/admin/references/cards/reorder", async (req, res) => {
    try {
      const { ids } = req.body;
      
      if (!Array.isArray(ids)) {
        return res.status(400).json({ message: "Invalid reorder data" });
      }
      
      const success = await storage.reorderReferenceCards(ids);
      
      if (!success) {
        return res.status(500).json({ message: "Failed to reorder cards" });
      }
      
      res.json({ message: "Cards reordered successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to reorder reference cards" });
    }
  });

  // === ADMIN AUTHENTICATION ROUTES ===
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }
      
      const token = await authenticateAdmin(username, password);
      
      if (!token) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      res.json({ token, message: "Login successful" });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/admin/logout", requireAuth, async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : '';
      
      if (token) {
        await logoutAdmin(token);
      }
      
      res.json({ message: "Logout successful" });
    } catch (error) {
      res.status(500).json({ error: "Logout failed" });
    }
  });

  // Check authentication status
  app.get("/api/admin/me", requireAuth, async (req, res) => {
    const session = (req as any).adminSession;
    res.json({ 
      username: session.username,
      adminId: session.adminId
    });
  });

  // === ADMIN CONTENT MANAGEMENT ROUTES ===
  
  // Get all site content
  app.get("/api/admin/content", requireAuth, async (req, res) => {
    try {
      const content = await storage.getAllSiteContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  // Get specific page content
  app.get("/api/admin/content/:pageKey", requireAuth, async (req, res) => {
    try {
      const { pageKey } = req.params;
      const content = await storage.getSiteContent(pageKey);
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch page content" });
    }
  });

  // Update specific page content
  app.put("/api/admin/content/:pageKey", requireAuth, async (req, res) => {
    try {
      const { pageKey } = req.params;
      const { content } = req.body;
      
      if (!content) {
        return res.status(400).json({ error: "Content is required" });
      }
      
      const updatedContent = await storage.updateSiteContent(pageKey, content);
      res.json(updatedContent);
    } catch (error) {
      console.error("Update content error:", error);
      res.status(500).json({ error: "Failed to update content" });
    }
  });

  // === MEDIA UPLOAD ROUTES ===
  
  // Get media uploads
  app.get("/api/admin/media", requireAuth, async (req, res) => {
    try {
      const media = await storage.getAllMediaUploads();
      res.json(media);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch media" });
    }
  });

  // Upload media file
  app.post("/api/admin/media/upload", requireAuth, upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }
      
      const { pageKey, usageContext, altText } = req.body;
      
      const mediaUpload = await storage.createMediaUpload({
        fileName: req.file.originalname,
        filePath: `/uploads/${req.file.filename}`,
        fileType: req.file.mimetype,
        fileSize: req.file.size.toString(),
        altText: altText || '',
        pageKey: pageKey || null,
        usageContext: usageContext || null
      });
      
      res.json(mediaUpload);
    } catch (error) {
      console.error("Media upload error:", error);
      res.status(500).json({ error: "Failed to upload media" });
    }
  });

  // Update media metadata
  app.put("/api/admin/media/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { altText, pageKey, usageContext } = req.body;
      
      const updatedMedia = await storage.updateMediaUpload(id, {
        altText,
        pageKey,
        usageContext
      });
      
      if (!updatedMedia) {
        return res.status(404).json({ error: "Media not found" });
      }
      
      res.json(updatedMedia);
    } catch (error) {
      res.status(500).json({ error: "Failed to update media" });
    }
  });

  // Delete media
  app.delete("/api/admin/media/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteMediaUpload(id);
      
      if (!success) {
        return res.status(404).json({ error: "Media not found" });
      }
      
      res.json({ message: "Media deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete media" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
