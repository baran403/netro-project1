import type { News } from "@shared/schema";

// News data structure for Netro Construction Group
// This file contains static news data structure and utility functions

export const newsCategories = {
  company: 'company',
  projects: 'projects', 
  awards: 'awards',
  technology: 'technology',
  sustainability: 'sustainability'
} as const;

export const newsCategoryLabels = {
  company: 'Şirket Haberleri',
  projects: 'Proje Haberleri',
  awards: 'Ödüller',
  technology: 'Teknoloji',
  sustainability: 'Sürdürülebilirlik'
} as const;

// Sample news data structure - this matches the backend storage
export const sampleNews: Omit<News, 'id' | 'createdAt'>[] = [
  {
    title: 'Netro Ankara\'da Yeni Endüstriyel Komplekse Temel Attı',
    slug: 'netro-ankarada-yeni-endustriyel-komplekse-temel-atti',
    excerpt: 'Sürdürülebilir tasarım ve gelişmiş üretim kapasitesi özelliklerine sahip bugüne kadarki en büyük endüstriyel projemizde inşaat başladı.',
    content: `Netro İnşaat Grubu, Ankara'da yeni bir endüstriyel kompleks projesine başladı. Sürdürülebilir tasarım ve gelişmiş üretim kapasitesi özelliklerine sahip bu proje, şirketin bugüne kadarki en büyük endüstriyel projesi olma özelliği taşıyor.

Proje kapsamında inşa edilecek 75.000 m²'lik alan üzerinde yer alacak kompleks, modern üretim teknolojileri ve çevre dostu yaklaşımlarla hayata geçirilecek. Projenin 2024 yılı sonunda tamamlanması hedefleniyor.

Netro İnşaat Grubu Genel Müdürü açıklamasında, "Bu proje sadece bir inşaat değil, aynı zamanda geleceğin üretim anlayışına örnek teşkil edecek bir model" dedi. Komplekste güneş enerjisi sistemleri, yağmur suyu toplama ve geri dönüşüm tesisleri yer alacak.

Proje, bölgede 500 kişiye doğrudan istihdam sağlayacak ve yerel ekonomiye önemli katkıda bulunacak. İnşaat sürecinde de çevresel etkilerin minimize edilmesi için özel önlemler alınıyor.`,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3',
    publishedAt: new Date('2023-12-15')
  },
  {
    title: 'Netro İnşaat Mükemmellik Ödülü Aldı',
    slug: 'netro-insaat-mukemmellik-odulu-aldi',
    excerpt: 'Türk inşaat sektöründe sürdürülebilir inşaat uygulamaları ve inovasyondaki üstün başarı için tanınma ödülü.',
    content: `Netro İnşaat Grubu, Türk İnşaat Sektörü Derneği (TİSD) tarafından düzenlenen "İnşaat Mükemmellik Ödülleri 2023" kapsamında "Sürdürülebilir İnşaat Uygulamaları" kategorisinde birinci seçildi.

Ödül töreni İstanbul Hilton Bomonti'de gerçekleşti ve sektörün önde gelen isimleri katıldı. Netro İnşaat Grubu adına ödülü, Genel Müdür Yardımcısı aldı.

Jüri, Netro'nun özellikle son üç yılda gerçekleştirdiği projelerde çevre dostu malzeme kullanımı, enerji verimliliği ve atık yönetimindeki başarılarını takdir ettiğini belirtti.

Şirket yetkilileri, bu ödülün kendileri için büyük bir gurur kaynağı olduğunu ve sürdürülebilir inşaat uygulamalarını yaygınlaştırma konusundaki kararlılıklarını pekiştirdiğini ifade etti.

Netro İnşaat Grubu, 2024 yılında da çevre dostu projelerine devam edeceğini ve LEED ve BREEAM sertifikasyonları için çalışmalarını artıracağını duyurdu.`,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3',
    publishedAt: new Date('2023-11-28')
  },
  {
    title: 'Netro Gelişmiş İnşaat Teknolojisine Yatırım Yapıyor',
    slug: 'netro-gelismis-insaat-teknolojisine-yatirim-yapiyor',
    excerpt: 'Akıllı yapı çözümleri ve otomatik inşaat süreçlerini uygulamak için teknoloji şirketleri ile yeni ortaklıklar.',
    content: `Netro İnşaat Grubu, dijital dönüşüm yatırımları kapsamında önde gelen teknoloji şirketleri ile stratejik ortaklıklar kurdu. Bu kapsamda BIM (Yapı Bilgi Modellemesi), IoT (Nesnelerin İnterneti) ve yapay zeka teknolojilerini projelerine entegre edecek.

Şirket, 2023 yılında teknoloji yatırımları için 15 milyon TL bütçe ayırdığını açıkladı. Bu bütçe ile drone teknolojisi, 3D baskı sistemleri ve akıllı şantiye yönetim platformları temin edilecek.

Netro İnşaat Grubu Teknoloji Direktörü, "İnşaat sektörü hızla dijitalleşiyor. Biz de bu dönüşümün öncüsü olmak istiyoruz" dedi. Yeni teknolojilerle inşaat sürelerinin %30, maliyetlerin %20 azaltılması hedefleniyor.

Pilot proje olarak Ankara'daki endüstriyel komplekste tüm bu teknolojiler test edilecek. Başarılı olan uygulamalar, şirketin tüm projelerine yaygınlaştırılacak.

Ayrıca şirket, çalışanlarının teknolojik yetkinliklerini artırmak için kapsamlı eğitim programları düzenliyor.`,
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3',
    publishedAt: new Date('2023-10-10')
  }
];

// Helper functions for news data manipulation
export const formatNewsDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatNewsTime = (date: string | Date): string => {
  return new Date(date).toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const generateNewsSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const truncateContent = (content: string, length: number = 160): string => {
  if (content.length <= length) return content;
  return content.substring(0, length).replace(/\s+\S*$/, '') + '...';
};

export const getReadingTime = (content: string): number => {
  const wordsPerMinute = 200; // Average reading speed in Turkish
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};

// Search and filter helpers
export const searchNews = (news: News[], query: string): News[] => {
  const lowercaseQuery = query.toLowerCase();
  return news.filter(item => 
    item.title.toLowerCase().includes(lowercaseQuery) ||
    item.excerpt.toLowerCase().includes(lowercaseQuery) ||
    item.content.toLowerCase().includes(lowercaseQuery)
  );
};

export const filterNewsByDateRange = (news: News[], startDate: Date, endDate: Date): News[] => {
  return news.filter(item => {
    const publishDate = new Date(item.publishedAt!);
    return publishDate >= startDate && publishDate <= endDate;
  });
};

export const getLatestNews = (news: News[], count: number = 5): News[] => {
  return news
    .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime())
    .slice(0, count);
};

export const getRelatedNews = (news: News[], currentNewsId: string, count: number = 3): News[] => {
  return news
    .filter(item => item.id !== currentNewsId)
    .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime())
    .slice(0, count);
};

// News statistics
export const getNewsStats = (news: News[]) => {
  const currentYear = new Date().getFullYear();
  const thisYearNews = news.filter(item => 
    new Date(item.publishedAt!).getFullYear() === currentYear
  );
  
  return {
    total: news.length,
    thisYear: thisYearNews.length,
    thisMonth: news.filter(item => {
      const publishDate = new Date(item.publishedAt!);
      const currentDate = new Date();
      return publishDate.getMonth() === currentDate.getMonth() && 
             publishDate.getFullYear() === currentDate.getFullYear();
    }).length,
    avgReadingTime: Math.round(
      news.reduce((acc, item) => acc + getReadingTime(item.content), 0) / news.length
    )
  };
};

// SEO helpers for news pages
export const generateNewsMetaTags = (newsItem: News) => {
  return {
    title: `${newsItem.title} - Netro İnşaat Grubu Haberler`,
    description: newsItem.excerpt,
    keywords: [
      'netro',
      'inşaat',
      'haber',
      'güncelleme',
      'proje',
      'başarı'
    ].join(', '),
    ogImage: newsItem.image || '',
    canonicalUrl: `/haber/${newsItem.slug}`,
    publishedTime: newsItem.publishedAt?.toISOString(),
    modifiedTime: newsItem.createdAt?.toISOString(),
    articleAuthor: 'Netro İnşaat Grubu'
  };
};

// Content helpers
export const extractFirstParagraph = (content: string): string => {
  const paragraphs = content.split('\n\n');
  return paragraphs[0] || '';
};

export const countWords = (text: string): number => {
  return text.split(/\s+/).filter(word => word.length > 0).length;
};

export const estimateReadingTime = (content: string): string => {
  const minutes = getReadingTime(content);
  return minutes === 1 ? '1 dakika' : `${minutes} dakika`;
};

// Newsletter and subscription helpers
export const generateNewsletterContent = (news: News[], count: number = 5) => {
  const latestNews = getLatestNews(news, count);
  return {
    subject: `Netro İnşaat Grubu - ${formatNewsDate(new Date())} Haberleri`,
    preview: `Bu haftanın en önemli ${latestNews.length} haberi`,
    content: latestNews
  };
};
