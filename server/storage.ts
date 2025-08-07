import { type User, type InsertUser, type Project, type InsertProject, type News, type InsertNews, type Contact, type InsertContact } from "@shared/schema";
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
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private news: Map<string, News>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.news = new Map();
    this.contacts = new Map();
    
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
      }
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, {
        ...project,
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
        createdAt: new Date()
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
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
