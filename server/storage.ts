import { 
  type User, 
  type InsertUser, 
  type Project, 
  type InsertProject, 
  type News, 
  type InsertNews, 
  type Contact, 
  type InsertContact, 
  type ReferencesConfig, 
  type InsertReferencesConfig, 
  type ReferenceCard, 
  type InsertReferenceCard,
  type SiteContent,
  type InsertSiteContent,
  type MediaUpload,
  type InsertMediaUpload
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Project methods
  getProjects(): Promise<Project[]>;
  getProjectsByCategory(category: string): Promise<Project[]>;
  getProjectBySlug(slug: string): Promise<Project | undefined>;
  getFeaturedProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  
  // News methods
  getNews(): Promise<News[]>;
  getNewsBySlug(slug: string): Promise<News | undefined>;
  createNews(news: InsertNews): Promise<News>;
  
  // Contact methods
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  
  // References methods
  getReferencesConfig(): Promise<ReferencesConfig | undefined>;
  updateReferencesConfig(config: InsertReferencesConfig): Promise<ReferencesConfig>;
  getReferenceCards(): Promise<ReferenceCard[]>;
  getReferenceCardsByCategory(category: string): Promise<ReferenceCard[]>;
  createReferenceCard(card: InsertReferenceCard): Promise<ReferenceCard>;
  updateReferenceCard(id: string, card: Partial<InsertReferenceCard>): Promise<ReferenceCard | undefined>;
  deleteReferenceCard(id: string): Promise<boolean>;
  reorderReferenceCards(ids: string[]): Promise<boolean>;
  
  // Site content methods for admin panel
  getAllSiteContent(): Promise<SiteContent[]>;
  getSiteContent(pageKey: string): Promise<SiteContent | undefined>;
  updateSiteContent(pageKey: string, content: InsertSiteContent['content']): Promise<SiteContent>;
  
  // Media upload methods for admin panel
  getAllMediaUploads(): Promise<MediaUpload[]>;
  getMediaUpload(id: string): Promise<MediaUpload | undefined>;
  createMediaUpload(media: InsertMediaUpload): Promise<MediaUpload>;
  updateMediaUpload(id: string, media: Partial<InsertMediaUpload>): Promise<MediaUpload | undefined>;
  deleteMediaUpload(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private news: Map<string, News>;
  private contacts: Map<string, Contact>;
  private referencesConfig: ReferencesConfig | undefined;
  private referenceCards: Map<string, ReferenceCard>;
  private siteContent: Map<string, SiteContent>;
  private mediaUploads: Map<string, MediaUpload>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.news = new Map();
    this.contacts = new Map();
    this.referenceCards = new Map();
    this.siteContent = new Map();
    this.mediaUploads = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample projects
    const sampleProjects: (Omit<Project, 'id' | 'createdAt'> & { id: string })[] = [
      {
        id: '1',
        title: 'Göl Ankara Lüks Villaları',
        slug: 'gol-ankara-luks-villalari',
        description: '21 metrelik geniş bir bulvara sahip olan Göl Ankara, 150.000 m²\'lik bir alana kurulmuş toplamda 85 lüks villadan oluşuyor.',
        location: 'Ankara, Türkiye',
        category: 'ongoing',
        projectType: 'residential',
        images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3'],
        area: '150.000 m²',
        client: 'Özel Yatırımcı',
        featured: true,
        completionDate: '2024'
      },
      {
        id: '2',
        title: 'Tekno Endüstriyel Merkezi',
        slug: 'tekno-endustriyel-merkezi',
        description: 'Modern sanayi merkezimiz çevreci üretim ve nitelikli yapılaşmanın önemini bilerek, yapılarımızı akıllı ve inovatif fikirler ile donatıyoruz.',
        location: 'İstanbul, Türkiye',
        category: 'completed',
        projectType: 'industrial',
        images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3'],
        area: '45.000 m²',
        client: 'Tekno Sanayi A.Ş.',
        featured: true,
        completionDate: '2023'
      },
      {
        id: '3',
        title: 'Metro Lojistik Merkezi',
        slug: 'metro-lojistik-merkezi',
        description: 'Kapsamlı lojistik ve depolama tesisi, sürdürülebilir yapı uygulamaları ile verimli tedarik zinciri operasyonları için tasarlandı.',
        location: 'İstanbul, Türkiye',
        category: 'completed',
        projectType: 'commercial',
        images: ['https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3'],
        area: '32.000 m²',
        client: 'Metro Lojistik A.Ş.',
        featured: true,
        completionDate: '2023'
      },
      {
        id: '4',
        title: 'Altın Hasat Gıda İşleme Tesisi',
        slug: 'altin-hasat-gida-isleme-tesisi',
        description: 'Hijyen odaklı tasarım ve verimli üretim düzeni ile son teknoloji gıda işleme tesisi.',
        location: 'Bursa, Türkiye',
        category: 'completed',
        projectType: 'industrial',
        images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3'],
        area: '18.000 m²',
        client: 'Altın Hasat Gıda A.Ş.',
        featured: false,
        completionDate: '2022'
      },
      {
        id: '5',
        title: 'Elite Tekstil Üretim Merkezi',
        slug: 'elite-tekstil-uretim-merkezi',
        description: 'Gelişmiş makine entegrasyonu ve işçi dostu ortam ile kapsamlı tekstil üretim tesisi.',
        location: 'Denizli, Türkiye',
        category: 'completed',
        projectType: 'industrial',
        images: ['https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3'],
        area: '25.000 m²',
        client: 'Elite Tekstil A.Ş.',
        featured: false,
        completionDate: '2022'
      },
      {
        id: '6',
        title: 'Ege Su Ürünleri İşleme Merkezi',
        slug: 'ege-su-urunleri-isleme-merkezi',
        description: 'Soğuk depolama kapasitesi ve ihracat kalitesi standartları ile modern su ürünleri işleme tesisi.',
        location: 'İzmir, Türkiye',
        category: 'completed',
        projectType: 'industrial',
        images: ['https://images.unsplash.com/photo-1565043666747-69f6646db940?ixlib=rb-4.0.3'],
        area: '22.000 m²',
        client: 'Ege Su Ürünleri A.Ş.',
        featured: false,
        completionDate: '2021'
      },
      {
        id: '7',
        title: 'İzmir Teknoloji Geliştirme Merkezi',
        slug: 'izmir-teknoloji-gelistirme-merkezi',
        description: 'Ar-Ge odaklı teknoloji şirketleri için tasarlanan modern ve akıllı ofis kompleksi.',
        location: 'İzmir, Türkiye',
        category: 'ongoing',
        projectType: 'commercial',
        images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3'],
        area: '35.000 m²',
        client: 'İzmir Teknoloji Geliştirme A.Ş.',
        featured: true,
        completionDate: '2024'
      },
      {
        id: '8',
        title: 'Bursa Otomotiv Endüstri Merkezi',
        slug: 'bursa-otomotiv-endustri-merkezi',
        description: 'Otomotiv sektörü için entegre üretim tesisi ve lojistik merkezi.',
        location: 'Bursa, Türkiye',
        category: 'ongoing',
        projectType: 'industrial',
        images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3'],
        area: '55.000 m²',
        client: 'Bursa Otomotiv Sanayi A.Ş.',
        featured: false,
        completionDate: '2025'
      },
      {
        id: '9',
        title: 'Antalya Marina Lüks Konut Projesi',
        slug: 'antalya-marina-luks-konut-projesi',
        description: 'Deniz manzaralı lüks konutlar ve sosyal yaşam alanları.',
        location: 'Antalya, Türkiye',
        category: 'ongoing',
        projectType: 'residential',
        images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3'],
        area: '28.000 m²',
        client: 'Antalya Marina A.Ş.',
        featured: true,
        completionDate: '2025'
      }
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, {
        ...project,
        images: project.images || null,
        area: project.area || null,
        client: project.client || null,
        featured: project.featured || null,
        completionDate: project.completionDate || null,
        createdAt: new Date()
      });
    });

    // Sample news
    const sampleNews: (Omit<News, 'id' | 'createdAt'> & { id: string })[] = [
      {
        id: '1',
        title: 'Netro Ankara\'da Yeni Endüstriyel Komplekse Temel Attı',
        slug: 'netro-ankarada-yeni-endustriyel-komplekse-temel-atti',
        excerpt: 'Sürdürülebilir tasarım ve gelişmiş üretim kapasitesi özelliklerine sahip bugüne kadarki en büyük endüstriyel projemizde inşaat başladı.',
        content: 'Netro İnşaat Grubu, Ankara\'da yeni bir endüstriyel kompleks projesine başladı. Sürdürülebilir tasarım ve gelişmiş üretim kapasitesi özelliklerine sahip bu proje, şirketin bugüne kadarki en büyük endüstriyel projesi olma özelliği taşıyor.',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3',
        publishedAt: new Date('2023-12-15')
      },
      {
        id: '2',
        title: 'Netro İnşaat Mükemmellik Ödülü Aldı',
        slug: 'netro-insaat-mukemmellik-odulu-aldi',
        excerpt: 'Türk inşaat sektöründe sürdürülebilir inşaat uygulamaları ve inovasyondaki üstün başarı için tanınma ödülü.',
        content: 'Netro İnşaat Grubu, Türk inşaat sektöründe sürdürülebilir inşaat uygulamaları ve inovasyondaki üstün başarısından dolayı prestijli bir ödül aldı.',
        image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3',
        publishedAt: new Date('2023-11-28')
      },
      {
        id: '3',
        title: 'Netro Gelişmiş İnşaat Teknolojisine Yatırım Yapıyor',
        slug: 'netro-gelismis-insaat-teknolojisine-yatirim-yapiyor',
        excerpt: 'Akıllı yapı çözümleri ve otomatik inşaat süreçlerini uygulamak için teknoloji şirketleri ile yeni ortaklıklar.',
        content: 'Netro İnşaat Grubu, akıllı yapı çözümleri ve otomatik inşaat süreçlerini uygulamak için teknoloji şirketleri ile yeni ortaklıklar kurdu.',
        image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3',
        publishedAt: new Date('2023-10-10')
      }
    ];

    sampleNews.forEach(newsItem => {
      this.news.set(newsItem.id, {
        ...newsItem,
        image: newsItem.image || null,
        publishedAt: newsItem.publishedAt || null,
        createdAt: new Date()
      });
    });

    // Initialize references config
    this.referencesConfig = {
      id: randomUUID(),
      pageTitle: "Referanslarımız",
      pageIntro: "Türkiye'nin önde gelen kuruluşları bizimle çalışmayı tercih ediyor",
      layoutType: "grid",
      sliderAutoplay: false,
      sliderSpeed: "3000",
      ctaButtonText: "Teklif İsteyin",
      ctaButtonUrl: "/iletisim",
      ctaButtonStyle: "primary",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Sample reference cards
    const sampleReferenceCards: (Omit<ReferenceCard, 'id' | 'createdAt' | 'updatedAt'> & { id: string })[] = [
      {
        id: '1',
        title: '150+ Tamamlanan Proje',
        description: '20 yılda başarıyla teslim edilen projeler',
        image: null,
        imageAlt: null,
        linkUrl: null,
        category: 'achievement',
        isActive: true,
        sortOrder: '1',
        metadata: {
          value: '150+',
          icon: 'Award',
          color: 'bg-netro-primary'
        }
      },
      {
        id: '2',
        title: '%98 Müşteri Memnuniyeti',
        description: 'Müşterilerimizin memnuniyet oranı',
        image: null,
        imageAlt: null,
        linkUrl: null,
        category: 'achievement',
        isActive: true,
        sortOrder: '2',
        metadata: {
          value: '%98',
          icon: 'Award',
          color: 'bg-netro-primary'
        }
      },
      {
        id: '3',
        title: 'Mehmet Kaya',
        description: 'Netro İnşaat Grubu ile çalışmak büyük bir memnuniyet verdi. Fabrikamızı zamanında ve kaliteli bir şekilde tamamladılar. Profesyonel yaklaşımları ve çözüm odaklı çalışmaları takdire şayan.',
        image: null,
        imageAlt: null,
        linkUrl: null,
        category: 'testimonial',
        isActive: true,
        sortOrder: '3',
        metadata: {
          company: 'Tekno Sanayi A.Ş.',
          position: 'Genel Müdür',
          rating: 5
        }
      },
      {
        id: '4',
        title: 'Tekno Sanayi A.Ş.',
        description: 'Endüstriyel üretim tesisi projesinde güvenilir iş ortağımız',
        image: null,
        imageAlt: 'Tekno Sanayi A.Ş. Logo',
        linkUrl: null,
        category: 'client',
        isActive: true,
        sortOrder: '4',
        metadata: {
          company: 'Tekno Sanayi A.Ş.'
        }
      },
      {
        id: '5',
        title: 'ISO 9001:2015',
        description: 'Kalite Yönetim Sistemi',
        image: null,
        imageAlt: null,
        linkUrl: null,
        category: 'certificate',
        isActive: true,
        sortOrder: '5',
        metadata: {
          icon: 'ISO',
          color: 'bg-blue-100 text-blue-600'
        }
      }
    ];

    sampleReferenceCards.forEach(card => {
      this.referenceCards.set(card.id, {
        ...card,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Project methods
  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(project => project.category === category)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getProjectBySlug(slug: string): Promise<Project | undefined> {
    return Array.from(this.projects.values()).find(project => project.slug === slug);
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(project => project.featured)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { 
      ...insertProject,
      images: insertProject.images || null,
      completionDate: insertProject.completionDate || null,
      area: insertProject.area || null,
      client: insertProject.client || null,
      featured: insertProject.featured || null,
      id, 
      createdAt: new Date() 
    };
    this.projects.set(id, project);
    return project;
  }

  // News methods
  async getNews(): Promise<News[]> {
    return Array.from(this.news.values()).sort((a, b) => 
      new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime()
    );
  }

  async getNewsBySlug(slug: string): Promise<News | undefined> {
    return Array.from(this.news.values()).find(news => news.slug === slug);
  }

  async createNews(insertNews: InsertNews): Promise<News> {
    const id = randomUUID();
    const news: News = { 
      ...insertNews,
      image: insertNews.image || null,
      id, 
      createdAt: new Date(),
      publishedAt: insertNews.publishedAt || new Date()
    };
    this.news.set(id, news);
    return news;
  }

  // Contact methods
  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact,
      phone: insertContact.phone || null,
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  // References methods
  async getReferencesConfig(): Promise<ReferencesConfig | undefined> {
    return this.referencesConfig;
  }

  async updateReferencesConfig(config: InsertReferencesConfig): Promise<ReferencesConfig> {
    if (!this.referencesConfig) {
      const id = randomUUID();
      this.referencesConfig = {
        ...config,
        sliderAutoplay: config.sliderAutoplay || null,
        sliderSpeed: config.sliderSpeed || null,
        ctaButtonStyle: config.ctaButtonStyle || null,
        isActive: config.isActive || null,
        id,
        createdAt: new Date(),
        updatedAt: new Date()
      };
    } else {
      this.referencesConfig = {
        ...this.referencesConfig,
        ...config,
        sliderAutoplay: config.sliderAutoplay ?? this.referencesConfig.sliderAutoplay,
        sliderSpeed: config.sliderSpeed ?? this.referencesConfig.sliderSpeed,
        ctaButtonStyle: config.ctaButtonStyle ?? this.referencesConfig.ctaButtonStyle,
        isActive: config.isActive ?? this.referencesConfig.isActive,
        updatedAt: new Date()
      };
    }
    return this.referencesConfig;
  }

  async getReferenceCards(): Promise<ReferenceCard[]> {
    return Array.from(this.referenceCards.values())
      .filter(card => card.isActive)
      .sort((a, b) => parseInt(a.sortOrder || '0') - parseInt(b.sortOrder || '0'));
  }

  async getReferenceCardsByCategory(category: string): Promise<ReferenceCard[]> {
    return Array.from(this.referenceCards.values())
      .filter(card => card.category === category && card.isActive)
      .sort((a, b) => parseInt(a.sortOrder || '0') - parseInt(b.sortOrder || '0'));
  }

  async createReferenceCard(card: InsertReferenceCard): Promise<ReferenceCard> {
    const id = randomUUID();
    const newCard: ReferenceCard = {
      ...card,
      image: card.image || null,
      imageAlt: card.imageAlt || null,
      linkUrl: card.linkUrl || null,
      isActive: card.isActive || null,
      sortOrder: card.sortOrder || null,
      metadata: card.metadata as any || null,
      id,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.referenceCards.set(id, newCard);
    return newCard;
  }

  async updateReferenceCard(id: string, cardUpdate: Partial<InsertReferenceCard>): Promise<ReferenceCard | undefined> {
    const existingCard = this.referenceCards.get(id);
    if (!existingCard) return undefined;

    const updatedCard: ReferenceCard = {
      ...existingCard,
      ...cardUpdate,
      image: cardUpdate.image ?? existingCard.image,
      imageAlt: cardUpdate.imageAlt ?? existingCard.imageAlt,
      linkUrl: cardUpdate.linkUrl ?? existingCard.linkUrl,
      isActive: cardUpdate.isActive ?? existingCard.isActive,
      sortOrder: cardUpdate.sortOrder ?? existingCard.sortOrder,
      metadata: cardUpdate.metadata as any ?? existingCard.metadata,
      updatedAt: new Date()
    };
    this.referenceCards.set(id, updatedCard);
    return updatedCard;
  }

  async deleteReferenceCard(id: string): Promise<boolean> {
    return this.referenceCards.delete(id);
  }

  async reorderReferenceCards(ids: string[]): Promise<boolean> {
    try {
      ids.forEach((id, index) => {
        const card = this.referenceCards.get(id);
        if (card) {
          this.referenceCards.set(id, {
            ...card,
            sortOrder: (index + 1).toString(),
            updatedAt: new Date()
          });
        }
      });
      return true;
    } catch {
      return false;
    }
  }

  // Site content methods for admin panel
  async getSiteContent(pageKey: string): Promise<SiteContent | undefined> {
    return this.siteContent.get(pageKey);
  }

  async updateSiteContent(pageKey: string, content: InsertSiteContent['content']): Promise<SiteContent> {
    const existing = this.siteContent.get(pageKey);
    const siteContent: SiteContent = {
      id: existing?.id || randomUUID(),
      pageKey,
      content: content as any,
      createdAt: existing?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    
    this.siteContent.set(pageKey, siteContent);
    return siteContent;
  }

  async getAllSiteContent(): Promise<SiteContent[]> {
    return Array.from(this.siteContent.values());
  }

  // Media upload methods for admin panel
  async getAllMediaUploads(): Promise<MediaUpload[]> {
    return Array.from(this.mediaUploads.values());
  }

  async getMediaUpload(id: string): Promise<MediaUpload | undefined> {
    return this.mediaUploads.get(id);
  }

  async createMediaUpload(upload: InsertMediaUpload): Promise<MediaUpload> {
    const mediaUpload: MediaUpload = {
      id: randomUUID(),
      ...upload,
      pageKey: upload.pageKey || null,
      fileSize: upload.fileSize || null,
      altText: upload.altText || null,
      usageContext: upload.usageContext || null,
      uploadedAt: new Date()
    };
    
    this.mediaUploads.set(mediaUpload.id, mediaUpload);
    return mediaUpload;
  }

  async updateMediaUpload(id: string, upload: Partial<InsertMediaUpload>): Promise<MediaUpload | undefined> {
    const existing = this.mediaUploads.get(id);
    if (!existing) return undefined;
    
    const updated: MediaUpload = { ...existing, ...upload };
    this.mediaUploads.set(id, updated);
    return updated;
  }

  async deleteMediaUpload(id: string): Promise<boolean> {
    return this.mediaUploads.delete(id);
  }
}

export const storage = new MemStorage();
