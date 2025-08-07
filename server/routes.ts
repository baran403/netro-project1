import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertReferencesConfigSchema, insertReferenceCardSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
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

  const httpServer = createServer(app);
  return httpServer;
}
