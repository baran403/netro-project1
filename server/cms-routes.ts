import type { Express } from "express";
import { z } from "zod";
import { cmsStorage } from "./cms-storage";
import { 
  insertPageSchema, 
  insertProjectEnhancedSchema,
  insertNewsEnhancedSchema,
  insertServiceSchema,
  insertReferenceEnhancedSchema,
  insertMediaSchema
} from "@shared/cms-schema";
import { requireAuth } from "./auth";

export function registerCMSRoutes(app: Express) {
  // ===============================
  // PAGE MANAGEMENT ROUTES
  // ===============================
  
  // Get all pages with filtering
  app.get("/api/cms/pages", requireAuth, async (req, res) => {
    try {
      const { status, locale, pageType } = req.query;
      const pages = await cmsStorage.getPages({
        status: status as string,
        locale: locale as string,
        pageType: pageType as string
      });
      res.json(pages);
    } catch (error) {
      console.error("Error fetching pages:", error);
      res.status(500).json({ error: "Failed to fetch pages" });
    }
  });

  // Get page by ID
  app.get("/api/cms/pages/:id", requireAuth, async (req, res) => {
    try {
      const page = await cmsStorage.getPageById(req.params.id);
      if (!page) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch page" });
    }
  });

  // Create new page
  app.post("/api/cms/pages", requireAuth, async (req, res) => {
    try {
      const pageData = insertPageSchema.parse(req.body);
      const page = await cmsStorage.createPage(pageData);
      res.status(201).json({ message: "Page created successfully", page });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid page data", details: error.errors });
      }
      console.error("Error creating page:", error);
      res.status(500).json({ error: "Failed to create page" });
    }
  });

  // Update page
  app.put("/api/cms/pages/:id", requireAuth, async (req, res) => {
    try {
      const pageData = insertPageSchema.partial().parse(req.body);
      const page = await cmsStorage.updatePage(req.params.id, pageData);
      
      if (!page) {
        return res.status(404).json({ error: "Page not found" });
      }
      
      res.json({ message: "Page updated successfully", page });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid page data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update page" });
    }
  });

  // Delete (archive) page
  app.delete("/api/cms/pages/:id", requireAuth, async (req, res) => {
    try {
      const success = await cmsStorage.deletePage(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json({ message: "Page archived successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete page" });
    }
  });

  // ===============================
  // PROJECT MANAGEMENT ROUTES
  // ===============================
  
  app.get("/api/cms/projects", requireAuth, async (req, res) => {
    try {
      const { status, locale, category } = req.query;
      const projects = await cmsStorage.getProjects({
        status: status as string,
        locale: locale as string,
        category: category as string
      });
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.get("/api/cms/projects/:id", requireAuth, async (req, res) => {
    try {
      const project = await cmsStorage.getProjectById(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  app.post("/api/cms/projects", requireAuth, async (req, res) => {
    try {
      const projectData = insertProjectEnhancedSchema.parse(req.body);
      const project = await cmsStorage.createProject(projectData);
      res.status(201).json({ message: "Project created successfully", project });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid project data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create project" });
    }
  });

  app.put("/api/cms/projects/:id", requireAuth, async (req, res) => {
    try {
      const projectData = insertProjectEnhancedSchema.partial().parse(req.body);
      const project = await cmsStorage.updateProject(req.params.id, projectData);
      
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      
      res.json({ message: "Project updated successfully", project });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid project data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update project" });
    }
  });

  app.delete("/api/cms/projects/:id", requireAuth, async (req, res) => {
    try {
      const success = await cmsStorage.deleteProject(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json({ message: "Project archived successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  // ===============================
  // NEWS MANAGEMENT ROUTES
  // ===============================
  
  app.get("/api/cms/news", requireAuth, async (req, res) => {
    try {
      const { status, locale, category } = req.query;
      const news = await cmsStorage.getNews({
        status: status as string,
        locale: locale as string,
        category: category as string
      });
      res.json(news);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });

  app.get("/api/cms/news/:id", requireAuth, async (req, res) => {
    try {
      const news = await cmsStorage.getNewsById(req.params.id);
      if (!news) {
        return res.status(404).json({ error: "News not found" });
      }
      res.json(news);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });

  app.post("/api/cms/news", requireAuth, async (req, res) => {
    try {
      const newsData = insertNewsEnhancedSchema.parse(req.body);
      const news = await cmsStorage.createNews(newsData);
      res.status(201).json({ message: "News created successfully", news });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid news data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create news" });
    }
  });

  app.put("/api/cms/news/:id", requireAuth, async (req, res) => {
    try {
      const newsData = insertNewsEnhancedSchema.partial().parse(req.body);
      const news = await cmsStorage.updateNews(req.params.id, newsData);
      
      if (!news) {
        return res.status(404).json({ error: "News not found" });
      }
      
      res.json({ message: "News updated successfully", news });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid news data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update news" });
    }
  });

  app.delete("/api/cms/news/:id", requireAuth, async (req, res) => {
    try {
      const success = await cmsStorage.deleteNews(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "News not found" });
      }
      res.json({ message: "News archived successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete news" });
    }
  });

  // Schedule news publication
  app.post("/api/cms/news/:id/schedule", requireAuth, async (req, res) => {
    try {
      const { publishedAt } = req.body;
      
      if (!publishedAt || new Date(publishedAt) <= new Date()) {
        return res.status(400).json({ error: "Invalid scheduled date" });
      }

      const news = await cmsStorage.updateNews(req.params.id, {
        status: 'scheduled',
        publishedAt: new Date(publishedAt)
      });

      if (!news) {
        return res.status(404).json({ error: "News not found" });
      }

      res.json({ message: "News scheduled successfully", news });
    } catch (error) {
      res.status(500).json({ error: "Failed to schedule news" });
    }
  });

  // ===============================
  // SERVICES MANAGEMENT ROUTES
  // ===============================
  
  app.get("/api/cms/services", requireAuth, async (req, res) => {
    try {
      const services = await cmsStorage.getServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.post("/api/cms/services", requireAuth, async (req, res) => {
    try {
      const serviceData = insertServiceSchema.parse(req.body);
      const service = await cmsStorage.createService(serviceData);
      res.status(201).json({ message: "Service created successfully", service });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid service data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create service" });
    }
  });

  app.put("/api/cms/services/:id", requireAuth, async (req, res) => {
    try {
      const serviceData = insertServiceSchema.partial().parse(req.body);
      const service = await cmsStorage.updateService(req.params.id, serviceData);
      
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      
      res.json({ message: "Service updated successfully", service });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid service data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update service" });
    }
  });

  app.delete("/api/cms/services/:id", requireAuth, async (req, res) => {
    try {
      const success = await cmsStorage.deleteService(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Service not found" });
      }
      res.json({ message: "Service deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete service" });
    }
  });

  // Reorder services
  app.post("/api/cms/services/reorder", requireAuth, async (req, res) => {
    try {
      const { ids } = req.body;
      
      if (!Array.isArray(ids)) {
        return res.status(400).json({ error: "Invalid reorder data" });
      }

      const success = await cmsStorage.reorderServices(ids);
      
      if (!success) {
        return res.status(500).json({ error: "Failed to reorder services" });
      }

      res.json({ message: "Services reordered successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to reorder services" });
    }
  });

  // ===============================
  // REFERENCES MANAGEMENT ROUTES
  // ===============================
  
  app.get("/api/cms/references", requireAuth, async (req, res) => {
    try {
      const references = await cmsStorage.getReferences();
      res.json(references);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch references" });
    }
  });

  app.post("/api/cms/references", requireAuth, async (req, res) => {
    try {
      const referenceData = insertReferenceEnhancedSchema.parse(req.body);
      const reference = await cmsStorage.createReference(referenceData);
      res.status(201).json({ message: "Reference created successfully", reference });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid reference data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create reference" });
    }
  });

  app.put("/api/cms/references/:id", requireAuth, async (req, res) => {
    try {
      const referenceData = insertReferenceEnhancedSchema.partial().parse(req.body);
      const reference = await cmsStorage.updateReference(req.params.id, referenceData);
      
      if (!reference) {
        return res.status(404).json({ error: "Reference not found" });
      }
      
      res.json({ message: "Reference updated successfully", reference });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid reference data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update reference" });
    }
  });

  app.delete("/api/cms/references/:id", requireAuth, async (req, res) => {
    try {
      const success = await cmsStorage.deleteReference(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Reference not found" });
      }
      res.json({ message: "Reference deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete reference" });
    }
  });

  app.post("/api/cms/references/reorder", requireAuth, async (req, res) => {
    try {
      const { ids } = req.body;
      
      if (!Array.isArray(ids)) {
        return res.status(400).json({ error: "Invalid reorder data" });
      }

      const success = await cmsStorage.reorderReferences(ids);
      
      if (!success) {
        return res.status(500).json({ error: "Failed to reorder references" });
      }

      res.json({ message: "References reordered successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to reorder references" });
    }
  });

  // ===============================
  // MEDIA MANAGEMENT ROUTES
  // ===============================
  
  app.get("/api/cms/media", requireAuth, async (req, res) => {
    try {
      const media = await cmsStorage.getMediaLibrary();
      res.json(media);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch media" });
    }
  });

  app.post("/api/cms/media", requireAuth, async (req, res) => {
    try {
      const mediaData = insertMediaSchema.parse(req.body);
      const media = await cmsStorage.createMedia(mediaData);
      res.status(201).json({ message: "Media created successfully", media });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid media data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create media" });
    }
  });

  app.put("/api/cms/media/:id", requireAuth, async (req, res) => {
    try {
      const mediaData = insertMediaSchema.partial().parse(req.body);
      const media = await cmsStorage.updateMedia(req.params.id, mediaData);
      
      if (!media) {
        return res.status(404).json({ error: "Media not found" });
      }
      
      res.json({ message: "Media updated successfully", media });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid media data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update media" });
    }
  });

  app.delete("/api/cms/media/:id", requireAuth, async (req, res) => {
    try {
      const success = await cmsStorage.deleteMedia(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Media not found" });
      }
      res.json({ message: "Media deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete media" });
    }
  });

  // ===============================
  // SETTINGS MANAGEMENT ROUTES
  // ===============================
  
  app.get("/api/cms/settings", requireAuth, async (req, res) => {
    try {
      const settings = await cmsStorage.getAllSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  app.put("/api/cms/settings/:key", requireAuth, async (req, res) => {
    try {
      const { key } = req.params;
      const { value } = req.body;
      
      await cmsStorage.updateSetting(key, value);
      res.json({ message: "Setting updated successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to update setting" });
    }
  });

  // ===============================
  // DASHBOARD & ANALYTICS ROUTES
  // ===============================
  
  app.get("/api/cms/dashboard", requireAuth, async (req, res) => {
    try {
      const [pages, projects, news, media, scheduledNews] = await Promise.all([
        cmsStorage.getPages(),
        cmsStorage.getProjects(),
        cmsStorage.getNews(),
        cmsStorage.getMediaLibrary(),
        cmsStorage.getScheduledNews()
      ]);

      const stats = {
        totalPages: pages.length,
        publishedPages: pages.filter(p => p.status === 'published').length,
        draftPages: pages.filter(p => p.status === 'draft').length,
        
        totalProjects: projects.length,
        publishedProjects: projects.filter(p => p.status === 'published').length,
        featuredProjects: projects.filter(p => p.featured && p.status === 'published').length,
        
        totalNews: news.length,
        publishedNews: news.filter(n => n.status === 'published').length,
        scheduledNews: scheduledNews.length,
        
        totalMedia: media.length,
        mediaSize: Math.round(media.reduce((acc, m) => acc + (m.sizeKB || 0), 0) / 1024), // MB
        
        // Today's updates
        updatedToday: [...pages, ...projects, ...news].filter(item => {
          const today = new Date().toDateString();
          return item.updatedAt && new Date(item.updatedAt).toDateString() === today;
        }).length
      };

      // Recent activity
      const recentActivity = await cmsStorage.getActivityLog(10);

      res.json({
        stats,
        recentActivity,
        scheduledContent: scheduledNews
      });
    } catch (error) {
      console.error("Dashboard error:", error);
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });

  // ===============================
  // CONTENT VERSIONING ROUTES
  // ===============================
  
  app.get("/api/cms/:contentType/:id/revisions", requireAuth, async (req, res) => {
    try {
      const { contentType, id } = req.params;
      const revisions = await cmsStorage.getRevisions(contentType, id);
      res.json(revisions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch revisions" });
    }
  });

  // ===============================
  // UTILITY ROUTES
  // ===============================
  
  // Generate slug from title
  app.post("/api/cms/generate-slug", requireAuth, async (req, res) => {
    try {
      const { title, collection, locale = 'tr' } = req.body;
      
      if (!title || !collection) {
        return res.status(400).json({ error: "Title and collection are required" });
      }
      
      const slug = await cmsStorage.generateSlug(title, collection, locale);
      res.json({ slug });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate slug" });
    }
  });

  // Scheduled content publication check (cron endpoint)
  app.post("/api/cms/publish-scheduled", async (req, res) => {
    try {
      await cmsStorage.publishScheduledContent();
      res.json({ message: "Scheduled content published successfully" });
    } catch (error) {
      console.error("Error publishing scheduled content:", error);
      res.status(500).json({ error: "Failed to publish scheduled content" });
    }
  });
}