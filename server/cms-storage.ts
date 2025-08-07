import { 
  type Page, 
  type InsertPage,
  type ProjectEnhanced, 
  type InsertProjectEnhanced,
  type NewsEnhanced, 
  type InsertNewsEnhanced,
  type Service,
  type InsertService,
  type ReferenceEnhanced,
  type InsertReferenceEnhanced,
  type MediaLibraryItem,
  type InsertMediaLibraryItem,
  type AdminUser,
  type InsertAdminUser,
  type ContentRevision,
  type ActivityLogEntry
} from "@shared/cms-schema";
import { randomUUID } from "crypto";

export interface ICMSStorage {
  // Page management
  getPages(filters?: { status?: string; locale?: string; pageType?: string }): Promise<Page[]>;
  getPageBySlug(slug: string, locale?: string): Promise<Page | undefined>;
  getPageById(id: string): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: string, page: Partial<InsertPage>): Promise<Page | undefined>;
  deletePage(id: string): Promise<boolean>;
  
  // Project management
  getProjects(filters?: { status?: string; locale?: string; category?: string }): Promise<ProjectEnhanced[]>;
  getProjectBySlug(slug: string, locale?: string): Promise<ProjectEnhanced | undefined>;
  getProjectById(id: string): Promise<ProjectEnhanced | undefined>;
  createProject(project: InsertProjectEnhanced): Promise<ProjectEnhanced>;
  updateProject(id: string, project: Partial<InsertProjectEnhanced>): Promise<ProjectEnhanced | undefined>;
  deleteProject(id: string): Promise<boolean>;
  getFeaturedProjects(locale?: string): Promise<ProjectEnhanced[]>;
  
  // News management
  getNews(filters?: { status?: string; locale?: string; category?: string }): Promise<NewsEnhanced[]>;
  getNewsBySlug(slug: string, locale?: string): Promise<NewsEnhanced | undefined>;
  getNewsById(id: string): Promise<NewsEnhanced | undefined>;
  createNews(news: InsertNewsEnhanced): Promise<NewsEnhanced>;
  updateNews(id: string, news: Partial<InsertNewsEnhanced>): Promise<NewsEnhanced | undefined>;
  deleteNews(id: string): Promise<boolean>;
  getScheduledNews(): Promise<NewsEnhanced[]>;
  
  // Services management
  getServices(filters?: { status?: string; locale?: string }): Promise<Service[]>;
  getServiceBySlug(slug: string, locale?: string): Promise<Service | undefined>;
  getServiceById(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;
  reorderServices(ids: string[]): Promise<boolean>;
  
  // References management
  getReferences(filters?: { status?: string; locale?: string }): Promise<ReferenceEnhanced[]>;
  getReferenceById(id: string): Promise<ReferenceEnhanced | undefined>;
  createReference(reference: InsertReferenceEnhanced): Promise<ReferenceEnhanced>;
  updateReference(id: string, reference: Partial<InsertReferenceEnhanced>): Promise<ReferenceEnhanced | undefined>;
  deleteReference(id: string): Promise<boolean>;
  reorderReferences(ids: string[]): Promise<boolean>;
  
  // Media management
  getMediaLibrary(filters?: { mimeType?: string; usedIn?: string }): Promise<MediaLibraryItem[]>;
  getMediaById(id: string): Promise<MediaLibraryItem | undefined>;
  createMedia(media: InsertMediaLibraryItem): Promise<MediaLibraryItem>;
  updateMedia(id: string, media: Partial<InsertMediaLibraryItem>): Promise<MediaLibraryItem | undefined>;
  deleteMedia(id: string): Promise<boolean>;
  
  // Settings management
  getSetting(key: string): Promise<any>;
  updateSetting(key: string, value: any): Promise<void>;
  getAllSettings(): Promise<Record<string, any>>;
  
  // User management
  getAdminUsers(): Promise<AdminUser[]>;
  getAdminUserById(id: string): Promise<AdminUser | undefined>;
  getAdminUserByUsername(username: string): Promise<AdminUser | undefined>;
  createAdminUser(user: InsertAdminUser): Promise<AdminUser>;
  updateAdminUser(id: string, user: Partial<InsertAdminUser>): Promise<AdminUser | undefined>;
  deleteAdminUser(id: string): Promise<boolean>;
  
  // Versioning
  createRevision(contentType: string, contentId: string, data: any, userId: string): Promise<ContentRevision>;
  getRevisions(contentType: string, contentId: string): Promise<ContentRevision[]>;
  
  // Activity logging
  logActivity(userId: string, action: string, contentType: string, contentId?: string, description?: string): Promise<ActivityLogEntry>;
  getActivityLog(limit?: number): Promise<ActivityLogEntry[]>;
  
  // Utility functions
  generateSlug(title: string, collection: string, locale?: string): Promise<string>;
  publishScheduledContent(): Promise<void>;
}

export class CMSMemoryStorage implements ICMSStorage {
  private pages: Map<string, Page>;
  private projects: Map<string, ProjectEnhanced>;
  private news: Map<string, NewsEnhanced>;
  private services: Map<string, Service>;
  private references: Map<string, ReferenceEnhanced>;
  private mediaLibrary: Map<string, MediaLibraryItem>;
  private adminUsers: Map<string, AdminUser>;
  private settings: Map<string, any>;
  private revisions: Map<string, ContentRevision>;
  private activityLog: ActivityLogEntry[];

  constructor() {
    this.pages = new Map();
    this.projects = new Map();
    this.news = new Map();
    this.services = new Map();
    this.references = new Map();
    this.mediaLibrary = new Map();
    this.adminUsers = new Map();
    this.settings = new Map();
    this.revisions = new Map();
    this.activityLog = [];
    
    this.initializeSeedData();
  }

  private async initializeSeedData() {
    // Initialize admin user
    const adminUser: AdminUser = {
      id: randomUUID(),
      username: 'admin',
      email: 'admin@netro.com',
      passwordHash: '$2b$10$8K1p/a0dQ2jZfHHJpLEzje2M8DBzNMbE2sTXKRn4UY8UWZRYOJFqC', // netro123!
      role: 'admin',
      firstName: 'Admin',
      lastName: 'User',
      isActive: true,
      lastLoginAt: null,
      createdAt: new Date()
    };
    this.adminUsers.set(adminUser.id, adminUser);

    // Initialize default settings
    this.settings.set('company', {
      name: 'Netro İnşaat Grubu',
      about: '1994 yılından bu yana Türkiye inşaat sektöründe güvenilir çözümler sunuyoruz.',
      mission: 'Kaliteli, güvenilir ve sürdürülebilir inşaat projeleri ile müşteri memnuniyetini en üst düzeyde tutmak.',
      vision: 'Türkiye\'nin önde gelen inşaat firması olmak ve uluslararası pazarlarda güçlü bir konuma sahip olmak.'
    });

    this.settings.set('contact', {
      address: 'İstanbul, Türkiye',
      phone: '+90 212 XXX XX XX',
      email: 'info@netro.com',
      mapEmbed: ''
    });

    this.settings.set('socials', {
      facebook: 'https://facebook.com/netro',
      instagram: 'https://instagram.com/netro',
      twitter: 'https://twitter.com/netro',
      linkedin: 'https://linkedin.com/company/netro',
      youtube: 'https://youtube.com/netro'
    });

    // Sample pages
    const homePage: Page = {
      id: 'page-home-tr',
      title: 'Ana Sayfa',
      slug: 'anasayfa',
      pageType: 'anasayfa',
      sections: [
        {
          type: 'hero',
          order: 1,
          content: {
            title: 'Türkiye\'nin Güvenilir İnşaat Ortağı',
            subtitle: '30 yıllık tecrübemizle, konut, ticari ve endüstriyel projelerde kaliteli çözümler sunuyoruz.',
            backgroundImage: '/uploads/hero-bg.jpg',
            ctaText: 'Projelerimizi İnceleyin',
            ctaLink: '/projeler'
          }
        },
        {
          type: 'stats',
          order: 2,
          content: {
            items: [
              { title: 'Tamamlanan Proje', value: '150+', icon: 'building' },
              { title: 'Yıllık Tecrübe', value: '30+', icon: 'calendar' },
              { title: 'Mutlu Müşteri', value: '500+', icon: 'users' }
            ]
          }
        }
      ],
      meta: {
        title: 'Netro İnşaat - Türkiye\'nin Güvenilir İnşaat Ortağı',
        description: '30 yıllık tecrübemizle konut, ticari ve endüstriyel projelerde kaliteli çözümler. İstanbul, Ankara, İzmir\'de hizmet veriyoruz.',
        ogImage: '/uploads/og-home.jpg'
      },
      locale: 'tr',
      status: 'published',
      publishedAt: new Date('2024-01-01'),
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01')
    };
    this.pages.set(homePage.id, homePage);

    // Sample project
    const sampleProject: ProjectEnhanced = {
      id: 'project-1',
      title: 'Göl Ankara Lüks Villaları',
      slug: 'gol-ankara-luks-villalari',
      summary: '150.000 m² alanda, 85 lüks villadan oluşan prestijli konut projesi',
      description: '21 metrelik geniş bulvara sahip Göl Ankara, modern mimarisi ve çevreci yaklaşımıyla dikkat çeken bir proje.',
      category: 'konut',
      location: 'Ankara, Türkiye',
      client: 'Özel Yatırımcı',
      projectStatus: 'devam',
      startDate: new Date('2023-03-01'),
      endDate: new Date('2024-12-01'),
      coverImage: '/uploads/projects/gol-ankara-cover.jpg',
      gallery: [
        '/uploads/projects/gol-ankara-1.jpg',
        '/uploads/projects/gol-ankara-2.jpg'
      ],
      tags: ['villa', 'lüks', 'ankara', 'konut'],
      area: '150.000 m²',
      featured: true,
      meta: {
        title: 'Göl Ankara Lüks Villaları - Netro İnşaat',
        description: 'Ankara\'da 150.000 m² alanda 85 lüks villadan oluşan prestijli konut projesi.',
        ogImage: '/uploads/projects/gol-ankara-cover.jpg'
      },
      locale: 'tr',
      status: 'published',
      publishedAt: new Date('2024-01-15'),
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15')
    };
    this.projects.set(sampleProject.id, sampleProject);

    // Sample news
    const sampleNews: NewsEnhanced = {
      id: 'news-1',
      title: 'Netro İnşaat Sürdürülebilirlik Ödülü Aldı',
      slug: 'netro-insaat-surdurulebilirlik-odulu-aldi',
      excerpt: 'Çevre dostu inşaat uygulamaları ve yenilikçi yaklaşımımız ile 2024 Sürdürülebilir İnşaat Ödülü\'ne layık görüldük.',
      content: '<p>Netro İnşaat olarak, çevre bilinci ve sürdürülebilir inşaat uygulamalarındaki öncü çalışmalarımız sonucunda 2024 Sürdürülebilir İnşaat Ödülü\'nü aldık.</p>',
      coverImage: '/uploads/news/sustainability-award.jpg',
      category: 'Ödül',
      tags: ['ödül', 'sürdürülebilirlik', 'çevre'],
      meta: {
        title: 'Netro İnşaat Sürdürülebilirlik Ödülü',
        description: 'Netro İnşaat çevre dostu uygulamaları ile 2024 Sürdürülebilir İnşaat Ödülü\'nü kazandı.'
      },
      locale: 'tr',
      status: 'published',
      publishedAt: new Date('2024-01-10'),
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10')
    };
    this.news.set(sampleNews.id, sampleNews);

    // Sample service
    const sampleService: Service = {
      id: 'service-1',
      title: 'Konut Projeleri',
      slug: 'konut-projeleri',
      excerpt: 'Modern yaşamın gereksinimlerini karşılayan kaliteli konut projeleri',
      content: '<p>Konut projelerinde modern mimarı ve kaliteli malzeme kullanımı ile hayalinizdeki evi inşa ediyoruz.</p>',
      iconOrImage: '/uploads/services/residential.svg',
      order: 1,
      meta: {
        title: 'Konut Projeleri - Netro İnşaat',
        description: 'Modern yaşamın gereksinimlerini karşılayan kaliteli konut projeleri'
      },
      locale: 'tr',
      status: 'published',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.services.set(sampleService.id, sampleService);

    // Sample reference
    const sampleReference: ReferenceEnhanced = {
      id: 'ref-1',
      companyName: 'Akbank T.A.Ş.',
      sector: 'Bankacılık',
      logo: '/uploads/references/akbank-logo.png',
      quote: 'Netro İnşaat ile çalıştığımız projede profesyonel yaklaşım ve zamanında teslimat bizi çok memnun etti.',
      website: 'https://www.akbank.com',
      order: 1,
      locale: 'tr',
      status: 'published',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.references.set(sampleReference.id, sampleReference);
  }

  // Page management
  async getPages(filters?: { status?: string; locale?: string; pageType?: string }): Promise<Page[]> {
    let pages = Array.from(this.pages.values());
    
    if (filters?.status) {
      pages = pages.filter(page => page.status === filters.status);
    }
    if (filters?.locale) {
      pages = pages.filter(page => page.locale === filters.locale);
    }
    if (filters?.pageType) {
      pages = pages.filter(page => page.pageType === filters.pageType);
    }
    
    return pages.sort((a, b) => new Date(b.updatedAt!).getTime() - new Date(a.updatedAt!).getTime());
  }

  async getPageBySlug(slug: string, locale = 'tr'): Promise<Page | undefined> {
    return Array.from(this.pages.values()).find(page => page.slug === slug && page.locale === locale);
  }

  async getPageById(id: string): Promise<Page | undefined> {
    return this.pages.get(id);
  }

  async createPage(pageData: InsertPage): Promise<Page> {
    const slug = await this.generateSlug(pageData.title, 'pages', pageData.locale);
    const page: Page = {
      id: randomUUID(),
      ...pageData,
      slug,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.pages.set(page.id, page);
    
    // Log activity
    await this.logActivity('system', 'create', 'page', page.id);
    
    return page;
  }

  async updatePage(id: string, pageData: Partial<InsertPage>): Promise<Page | undefined> {
    const existing = this.pages.get(id);
    if (!existing) return undefined;

    // Create revision before updating
    await this.createRevision('page', id, existing, 'system');

    const updated: Page = {
      ...existing,
      ...pageData,
      updatedAt: new Date()
    };
    this.pages.set(id, updated);
    
    await this.logActivity('system', 'update', 'page', id);
    return updated;
  }

  async deletePage(id: string): Promise<boolean> {
    const existing = this.pages.get(id);
    if (!existing) return false;

    // Soft delete - archive instead
    const archived = { ...existing, status: 'archived' as const, updatedAt: new Date() };
    this.pages.set(id, archived);
    
    await this.logActivity('system', 'archive', 'page', id);
    return true;
  }

  // Project management
  async getProjects(filters?: { status?: string; locale?: string; category?: string }): Promise<ProjectEnhanced[]> {
    let projects = Array.from(this.projects.values());
    
    if (filters?.status) {
      projects = projects.filter(project => project.status === filters.status);
    }
    if (filters?.locale) {
      projects = projects.filter(project => project.locale === filters.locale);
    }
    if (filters?.category) {
      projects = projects.filter(project => project.category === filters.category);
    }
    
    return projects.sort((a, b) => new Date(b.updatedAt!).getTime() - new Date(a.updatedAt!).getTime());
  }

  async getProjectBySlug(slug: string, locale = 'tr'): Promise<ProjectEnhanced | undefined> {
    return Array.from(this.projects.values()).find(project => project.slug === slug && project.locale === locale);
  }

  async getProjectById(id: string): Promise<ProjectEnhanced | undefined> {
    return this.projects.get(id);
  }

  async createProject(projectData: InsertProjectEnhanced): Promise<ProjectEnhanced> {
    const slug = await this.generateSlug(projectData.title, 'projects', projectData.locale);
    const project: ProjectEnhanced = {
      id: randomUUID(),
      ...projectData,
      slug,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.projects.set(project.id, project);
    
    await this.logActivity('system', 'create', 'project', project.id);
    return project;
  }

  async updateProject(id: string, projectData: Partial<InsertProjectEnhanced>): Promise<ProjectEnhanced | undefined> {
    const existing = this.projects.get(id);
    if (!existing) return undefined;

    await this.createRevision('project', id, existing, 'system');

    const updated: ProjectEnhanced = {
      ...existing,
      ...projectData,
      updatedAt: new Date()
    };
    this.projects.set(id, updated);
    
    await this.logActivity('system', 'update', 'project', id);
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    const existing = this.projects.get(id);
    if (!existing) return false;

    const archived = { ...existing, status: 'archived' as const, updatedAt: new Date() };
    this.projects.set(id, archived);
    
    await this.logActivity('system', 'archive', 'project', id);
    return true;
  }

  async getFeaturedProjects(locale = 'tr'): Promise<ProjectEnhanced[]> {
    return Array.from(this.projects.values())
      .filter(project => project.featured && project.status === 'published' && project.locale === locale)
      .sort((a, b) => new Date(b.updatedAt!).getTime() - new Date(a.updatedAt!).getTime());
  }

  // News management methods (similar pattern)
  async getNews(filters?: { status?: string; locale?: string; category?: string }): Promise<NewsEnhanced[]> {
    let news = Array.from(this.news.values());
    
    if (filters?.status) news = news.filter(item => item.status === filters.status);
    if (filters?.locale) news = news.filter(item => item.locale === filters.locale);
    if (filters?.category) news = news.filter(item => item.category === filters.category);
    
    return news.sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());
  }

  async getNewsBySlug(slug: string, locale = 'tr'): Promise<NewsEnhanced | undefined> {
    return Array.from(this.news.values()).find(item => item.slug === slug && item.locale === locale);
  }

  async getNewsById(id: string): Promise<NewsEnhanced | undefined> {
    return this.news.get(id);
  }

  async createNews(newsData: InsertNewsEnhanced): Promise<NewsEnhanced> {
    const slug = await this.generateSlug(newsData.title, 'news', newsData.locale);
    const news: NewsEnhanced = {
      id: randomUUID(),
      ...newsData,
      slug,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.news.set(news.id, news);
    
    await this.logActivity('system', 'create', 'news', news.id);
    return news;
  }

  async updateNews(id: string, newsData: Partial<InsertNewsEnhanced>): Promise<NewsEnhanced | undefined> {
    const existing = this.news.get(id);
    if (!existing) return undefined;

    await this.createRevision('news', id, existing, 'system');

    const updated: NewsEnhanced = {
      ...existing,
      ...newsData,
      updatedAt: new Date()
    };
    this.news.set(id, updated);
    
    await this.logActivity('system', 'update', 'news', id);
    return updated;
  }

  async deleteNews(id: string): Promise<boolean> {
    const existing = this.news.get(id);
    if (!existing) return false;

    const archived = { ...existing, status: 'archived' as const, updatedAt: new Date() };
    this.news.set(id, archived);
    
    await this.logActivity('system', 'archive', 'news', id);
    return true;
  }

  async getScheduledNews(): Promise<NewsEnhanced[]> {
    const now = new Date();
    return Array.from(this.news.values())
      .filter(item => item.status === 'scheduled' && item.publishedAt && new Date(item.publishedAt) <= now);
  }

  // Utility implementations
  async generateSlug(title: string, collection: string, locale = 'tr'): Promise<string> {
    const turkishMap: Record<string, string> = {
      'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
      'Ç': 'c', 'Ğ': 'g', 'I': 'i', 'İ': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u'
    };
    
    let slug = title.toLowerCase();
    
    for (const [turkish, english] of Object.entries(turkishMap)) {
      slug = slug.replace(new RegExp(turkish, 'g'), english);
    }
    
    slug = slug
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    // Check uniqueness
    let uniqueSlug = slug;
    let counter = 1;
    
    while (await this.checkSlugExists(uniqueSlug, collection, locale)) {
      uniqueSlug = `${slug}-${counter}`;
      counter++;
    }
    
    return uniqueSlug;
  }

  private async checkSlugExists(slug: string, collection: string, locale: string): Promise<boolean> {
    switch (collection) {
      case 'pages':
        return Array.from(this.pages.values()).some(item => item.slug === slug && item.locale === locale);
      case 'projects':
        return Array.from(this.projects.values()).some(item => item.slug === slug && item.locale === locale);
      case 'news':
        return Array.from(this.news.values()).some(item => item.slug === slug && item.locale === locale);
      case 'services':
        return Array.from(this.services.values()).some(item => item.slug === slug && item.locale === locale);
      default:
        return false;
    }
  }

  async publishScheduledContent(): Promise<void> {
    const now = new Date();
    
    // Check pages
    for (const [id, page] of this.pages) {
      if (page.status === 'scheduled' && page.publishedAt && new Date(page.publishedAt) <= now) {
        page.status = 'published';
        page.updatedAt = new Date();
        await this.logActivity('system', 'publish', 'page', id, 'Scheduled publication');
      }
    }
    
    // Check projects
    for (const [id, project] of this.projects) {
      if (project.status === 'scheduled' && project.publishedAt && new Date(project.publishedAt) <= now) {
        project.status = 'published';
        project.updatedAt = new Date();
        await this.logActivity('system', 'publish', 'project', id, 'Scheduled publication');
      }
    }
    
    // Check news
    for (const [id, newsItem] of this.news) {
      if (newsItem.status === 'scheduled' && newsItem.publishedAt && new Date(newsItem.publishedAt) <= now) {
        newsItem.status = 'published';
        newsItem.updatedAt = new Date();
        await this.logActivity('system', 'publish', 'news', id, 'Scheduled publication');
      }
    }
  }

  // Simple implementations for remaining interface methods
  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }
  
  async getServiceBySlug(slug: string, locale = 'tr'): Promise<Service | undefined> {
    return Array.from(this.services.values()).find(service => service.slug === slug && service.locale === locale);
  }
  
  async getServiceById(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }
  
  async createService(serviceData: InsertService): Promise<Service> {
    const service: Service = { id: randomUUID(), ...serviceData, createdAt: new Date(), updatedAt: new Date() };
    this.services.set(service.id, service);
    return service;
  }
  
  async updateService(id: string, serviceData: Partial<InsertService>): Promise<Service | undefined> {
    const existing = this.services.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...serviceData, updatedAt: new Date() };
    this.services.set(id, updated);
    return updated;
  }
  
  async deleteService(id: string): Promise<boolean> {
    return this.services.delete(id);
  }
  
  async reorderServices(ids: string[]): Promise<boolean> {
    ids.forEach((id, index) => {
      const service = this.services.get(id);
      if (service) {
        service.order = index + 1;
        service.updatedAt = new Date();
      }
    });
    return true;
  }

  async getReferences(): Promise<ReferenceEnhanced[]> {
    return Array.from(this.references.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }
  
  async getReferenceById(id: string): Promise<ReferenceEnhanced | undefined> {
    return this.references.get(id);
  }
  
  async createReference(referenceData: InsertReferenceEnhanced): Promise<ReferenceEnhanced> {
    const reference: ReferenceEnhanced = { id: randomUUID(), ...referenceData, createdAt: new Date(), updatedAt: new Date() };
    this.references.set(reference.id, reference);
    return reference;
  }
  
  async updateReference(id: string, referenceData: Partial<InsertReferenceEnhanced>): Promise<ReferenceEnhanced | undefined> {
    const existing = this.references.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...referenceData, updatedAt: new Date() };
    this.references.set(id, updated);
    return updated;
  }
  
  async deleteReference(id: string): Promise<boolean> {
    return this.references.delete(id);
  }
  
  async reorderReferences(ids: string[]): Promise<boolean> {
    ids.forEach((id, index) => {
      const reference = this.references.get(id);
      if (reference) {
        reference.order = index + 1;
        reference.updatedAt = new Date();
      }
    });
    return true;
  }

  async getMediaLibrary(): Promise<MediaLibraryItem[]> {
    return Array.from(this.mediaLibrary.values()).sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }
  
  async getMediaById(id: string): Promise<MediaLibraryItem | undefined> {
    return this.mediaLibrary.get(id);
  }
  
  async createMedia(mediaData: InsertMediaLibraryItem): Promise<MediaLibraryItem> {
    const media: MediaLibraryItem = { id: randomUUID(), ...mediaData, createdAt: new Date() };
    this.mediaLibrary.set(media.id, media);
    return media;
  }
  
  async updateMedia(id: string, mediaData: Partial<InsertMediaLibraryItem>): Promise<MediaLibraryItem | undefined> {
    const existing = this.mediaLibrary.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...mediaData };
    this.mediaLibrary.set(id, updated);
    return updated;
  }
  
  async deleteMedia(id: string): Promise<boolean> {
    return this.mediaLibrary.delete(id);
  }

  async getSetting(key: string): Promise<any> {
    return this.settings.get(key);
  }
  
  async updateSetting(key: string, value: any): Promise<void> {
    this.settings.set(key, value);
  }
  
  async getAllSettings(): Promise<Record<string, any>> {
    const settings: Record<string, any> = {};
    for (const [key, value] of this.settings) {
      settings[key] = value;
    }
    return settings;
  }

  async getAdminUsers(): Promise<AdminUser[]> {
    return Array.from(this.adminUsers.values());
  }
  
  async getAdminUserById(id: string): Promise<AdminUser | undefined> {
    return this.adminUsers.get(id);
  }
  
  async getAdminUserByUsername(username: string): Promise<AdminUser | undefined> {
    return Array.from(this.adminUsers.values()).find(user => user.username === username);
  }
  
  async createAdminUser(userData: InsertAdminUser): Promise<AdminUser> {
    const user: AdminUser = { id: randomUUID(), ...userData, createdAt: new Date(), lastLoginAt: null, isActive: true };
    this.adminUsers.set(user.id, user);
    return user;
  }
  
  async updateAdminUser(id: string, userData: Partial<InsertAdminUser>): Promise<AdminUser | undefined> {
    const existing = this.adminUsers.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...userData as any };
    this.adminUsers.set(id, updated);
    return updated;
  }
  
  async deleteAdminUser(id: string): Promise<boolean> {
    return this.adminUsers.delete(id);
  }

  async createRevision(contentType: string, contentId: string, data: any, userId: string): Promise<ContentRevision> {
    const revision: ContentRevision = {
      id: randomUUID(),
      contentType,
      contentId,
      data,
      userId,
      createdAt: new Date()
    };
    this.revisions.set(revision.id, revision);
    return revision;
  }
  
  async getRevisions(contentType: string, contentId: string): Promise<ContentRevision[]> {
    return Array.from(this.revisions.values())
      .filter(revision => revision.contentType === contentType && revision.contentId === contentId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async logActivity(userId: string, action: string, contentType: string, contentId?: string, description?: string): Promise<ActivityLogEntry> {
    const activity: ActivityLogEntry = {
      id: randomUUID(),
      userId,
      action,
      contentType,
      contentId,
      description,
      ipAddress: null,
      userAgent: null,
      createdAt: new Date()
    };
    this.activityLog.push(activity);
    
    // Keep only last 1000 activities
    if (this.activityLog.length > 1000) {
      this.activityLog = this.activityLog.slice(-1000);
    }
    
    return activity;
  }
  
  async getActivityLog(limit = 50): Promise<ActivityLogEntry[]> {
    return this.activityLog
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime())
      .slice(0, limit);
  }
}

export const cmsStorage = new CMSMemoryStorage();