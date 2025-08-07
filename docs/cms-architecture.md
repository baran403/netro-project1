# Kapsamlı CMS/Admin Panel Mimarisi - Netro İnşaat

## 1) İÇERİK ŞEMASI (JSON Schema)

### Pages (Statik Sayfalar)
```json
{
  "type": "object",
  "properties": {
    "id": {"type": "string", "format": "uuid"},
    "title": {"type": "string", "minLength": 3, "maxLength": 120},
    "slug": {"type": "string", "pattern": "^[a-z0-9-]+$"},
    "pageType": {
      "type": "string", 
      "enum": ["anasayfa", "kurumsal", "faaliyet-alanlari", "projeler", "referanslar", "haberler", "iletisim"]
    },
    "sections": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "type": {"enum": ["hero", "text", "gallery", "stats", "contact-form", "reference-carousel"]},
          "content": {"type": "object"},
          "order": {"type": "integer"}
        }
      }
    },
    "meta": {
      "type": "object",
      "properties": {
        "title": {"type": "string", "maxLength": 60},
        "description": {"type": "string", "maxLength": 160},
        "ogImage": {"type": "string"}
      }
    },
    "locale": {"enum": ["tr", "en"]},
    "status": {"enum": ["draft", "scheduled", "published", "archived"]},
    "publishedAt": {"type": "string", "format": "date-time"},
    "createdAt": {"type": "string", "format": "date-time"},
    "updatedAt": {"type": "string", "format": "date-time"}
  },
  "required": ["title", "slug", "pageType", "locale", "status"]
}
```

### Projects
```json
{
  "type": "object",
  "properties": {
    "id": {"type": "string", "format": "uuid"},
    "title": {"type": "string", "minLength": 3, "maxLength": 120},
    "slug": {"type": "string", "pattern": "^[a-z0-9-]+$"},
    "summary": {"type": "string", "maxLength": 280},
    "description": {"type": "string"},
    "category": {"enum": ["konut", "ticari", "altyapi", "diğer"]},
    "location": {"type": "string"},
    "client": {"type": "string"},
    "projectStatus": {"enum": ["devam", "tamamlandi"]},
    "startDate": {"type": "string", "format": "date"},
    "endDate": {"type": "string", "format": "date"},
    "coverImage": {"type": "string"},
    "gallery": {
      "type": "array", 
      "maxItems": 20,
      "items": {"type": "string"}
    },
    "tags": {"type": "array", "items": {"type": "string"}},
    "area": {"type": "string"},
    "featured": {"type": "boolean"},
    "meta": {"$ref": "#/definitions/meta"},
    "locale": {"enum": ["tr", "en"]},
    "status": {"enum": ["draft", "scheduled", "published", "archived"]},
    "publishedAt": {"type": "string", "format": "date-time"}
  },
  "required": ["title", "slug", "category", "projectStatus", "locale"]
}
```

### News
```json
{
  "type": "object",
  "properties": {
    "id": {"type": "string", "format": "uuid"},
    "title": {"type": "string", "minLength": 3, "maxLength": 120},
    "slug": {"type": "string"},
    "excerpt": {"type": "string", "maxLength": 280},
    "content": {"type": "string"},
    "coverImage": {"type": "string"},
    "category": {"type": "string"},
    "tags": {"type": "array", "items": {"type": "string"}},
    "publishedAt": {"type": "string", "format": "date-time"},
    "meta": {"$ref": "#/definitions/meta"},
    "locale": {"enum": ["tr", "en"]},
    "status": {"enum": ["draft", "scheduled", "published", "archived"]}
  },
  "required": ["title", "slug", "excerpt", "content", "locale"]
}
```

### References
```json
{
  "type": "object",
  "properties": {
    "id": {"type": "string", "format": "uuid"},
    "companyName": {"type": "string"},
    "sector": {"type": "string"},
    "logo": {"type": "string"},
    "quote": {"type": "string"},
    "website": {"type": "string", "format": "uri"},
    "order": {"type": "integer"},
    "locale": {"enum": ["tr", "en"]},
    "status": {"enum": ["draft", "published", "archived"]}
  },
  "required": ["companyName", "sector", "locale"]
}
```

### Services (Faaliyet Alanları)
```json
{
  "type": "object",
  "properties": {
    "id": {"type": "string", "format": "uuid"},
    "title": {"type": "string", "minLength": 3, "maxLength": 120},
    "slug": {"type": "string"},
    "excerpt": {"type": "string", "maxLength": 280},
    "content": {"type": "string"},
    "iconOrImage": {"type": "string"},
    "order": {"type": "integer"},
    "meta": {"$ref": "#/definitions/meta"},
    "locale": {"enum": ["tr", "en"]},
    "status": {"enum": ["draft", "published", "archived"]}
  },
  "required": ["title", "slug", "locale"]
}
```

### MediaLibrary
```json
{
  "type": "object",
  "properties": {
    "id": {"type": "string", "format": "uuid"},
    "fileName": {"type": "string"},
    "originalName": {"type": "string"},
    "url": {"type": "string"},
    "webpUrl": {"type": "string"},
    "thumbnails": {
      "type": "object",
      "properties": {
        "sm": {"type": "string"},
        "md": {"type": "string"},
        "lg": {"type": "string"}
      }
    },
    "alt": {"type": "string"},
    "width": {"type": "integer"},
    "height": {"type": "integer"},
    "sizeKB": {"type": "integer"},
    "mimeType": {"type": "string"},
    "focalPoint": {
      "type": "object",
      "properties": {"x": {"type": "number"}, "y": {"type": "number"}}
    },
    "tags": {"type": "array", "items": {"type": "string"}},
    "usedIn": {"type": "array", "items": {"type": "string"}},
    "createdAt": {"type": "string", "format": "date-time"}
  },
  "required": ["fileName", "url", "mimeType"]
}
```

### Settings
```json
{
  "type": "object",
  "properties": {
    "company": {
      "type": "object",
      "properties": {
        "name": {"type": "string"},
        "about": {"type": "string"},
        "mission": {"type": "string"},
        "vision": {"type": "string"}
      }
    },
    "contact": {
      "type": "object", 
      "properties": {
        "address": {"type": "string"},
        "phone": {"type": "string"},
        "email": {"type": "string", "format": "email"},
        "mapEmbed": {"type": "string"}
      }
    },
    "socials": {
      "type": "object",
      "properties": {
        "facebook": {"type": "string"},
        "instagram": {"type": "string"},
        "twitter": {"type": "string"},
        "linkedin": {"type": "string"},
        "youtube": {"type": "string"}
      }
    },
    "headerNav": {"type": "array"},
    "footerNav": {"type": "array"},
    "i18n": {
      "type": "object",
      "properties": {
        "default": {"type": "string", "default": "tr"},
        "enabled": {"type": "array", "default": ["tr", "en"]}
      }
    }
  }
}
```

## 2) API SÖZLEŞMESİ

### Authentication
```
POST /api/admin/login
Body: {"username": "admin", "password": "password"}
Response: {"token": "jwt_token", "refreshToken": "refresh_token", "user": {...}}

POST /api/admin/refresh
Body: {"refreshToken": "refresh_token"}
Response: {"token": "new_jwt_token"}

POST /api/admin/logout
Headers: {"Authorization": "Bearer jwt_token"}
Response: {"success": true}
```

### Content Management
```
GET /api/admin/pages?status=published&locale=tr&page=1&limit=20
Response: {
  "data": [{"id": "uuid", "title": "Ana Sayfa", ...}],
  "total": 50,
  "page": 1,
  "limit": 20
}

POST /api/admin/pages
Body: {"title": "Yeni Sayfa", "pageType": "kurumsal", ...}
Response: {"id": "uuid", "message": "Page created successfully"}

PUT /api/admin/pages/:id
Body: {"title": "Güncellenmiş Başlık", ...}
Response: {"message": "Page updated successfully"}

DELETE /api/admin/pages/:id
Response: {"message": "Page archived successfully"}

GET /api/admin/pages/:id/revisions
Response: {"revisions": [{"id": "uuid", "createdAt": "2024-01-01", "changes": [...]}]}

POST /api/admin/pages/:id/rollback/:revisionId
Response: {"message": "Page rolled back successfully"}
```

### Projects API
```
GET /api/admin/projects?category=konut&status=published&locale=tr
POST /api/admin/projects
PUT /api/admin/projects/:id
DELETE /api/admin/projects/:id
GET /api/admin/projects/:id/revisions
POST /api/admin/projects/:id/rollback/:revisionId
```

### News API
```
GET /api/admin/news?scheduled=true&publishedAt_gte=2024-01-01
POST /api/admin/news
PUT /api/admin/news/:id
DELETE /api/admin/news/:id
POST /api/admin/news/:id/schedule
Body: {"publishedAt": "2024-01-15T10:00:00Z"}
```

### Media API
```
POST /api/admin/media/upload
Content-Type: multipart/form-data
Response: {
  "id": "uuid",
  "url": "/uploads/original/image.jpg",
  "webpUrl": "/uploads/webp/image.webp",
  "thumbnails": {
    "sm": "/uploads/thumbs/sm_image.webp",
    "md": "/uploads/thumbs/md_image.webp", 
    "lg": "/uploads/thumbs/lg_image.webp"
  }
}

GET /api/admin/media?type=image&used=false&page=1
PUT /api/admin/media/:id
Body: {"alt": "Yeni alt metin", "tags": ["building", "construction"]}
DELETE /api/admin/media/:id
```

### Settings API
```
GET /api/admin/settings
PUT /api/admin/settings
Body: {"company": {"name": "Netro İnşaat"}, "contact": {...}}
```

## 3) PANEL EKRAN HARİTASI

### Genel Bakış (/admin/dashboard)
- **Özet Kartları**: Toplam sayfa (12), Yayınlı proje (8), Taslak haber (3), Medya sayısı (45), Bugün güncellenen (2)
- **Son Aktiviteler**: Tablo listesi - kullanıcı, işlem, içerik, tarih
- **Planlı Yayın Takvimi**: Bu hafta yayınlanacak içerikler
- **Hızlı İşlemler**: Yeni sayfa, yeni proje, medya yükle butonları

### İçerik Yönetimi
#### Sayfalar (/admin/pages)
- **Liste Görünümü**: Başlık, tür, durum, dil, son güncelleme, işlemler
- **Filtreler**: Sayfa türü, durum, dil, tarih aralığı
- **Arama**: Başlık ve içerik araması
- **Toplu İşlemler**: Çoklu seçim, yayınla/arşivle, sil

#### Sayfa Düzenleme (/admin/pages/edit/:id)
- **Temel Bilgiler**: Başlık, slug (otomatik), sayfa türü
- **Bölümler**: Sürükle-bırak ile sıralı rich-text blokları
  - Hero Bölümü: Başlık, alt başlık, arka plan görseli, CTA butonu
  - Metin Bölümü: Rich text editör (H1-H6, bold, italic, link, liste)
  - Galeri Bölümü: Çoklu görsel seçici, açıklama
  - Sayı Kartları: Başlık, sayı, ikon, açıklama blokları
  - Referans Karuseli: Referans seçici, otomatik/manuel geçiş
  - İletişim Formu: Form alanları, alıcı e-posta
- **SEO**: Meta başlık, açıklama, OG görsel
- **Dil**: TR (zorunlu), EN (isteğe bağlı), eksik alanlarda TR fallback
- **Durum**: Taslak, planlı (tarih seçici), yayınlı, arşivli
- **Önizleme**: Canlı önizleme her iki dilde
- **İşlemler**: Kaydet, yayınla, planlı yayın, revizyon geçmişi

#### Projeler (/admin/projects)
- **Liste**: Başlık, kategori, durum (devam/tamamlandı), konum, müşteri, tarih
- **Filtreler**: Kategori, proje durumu, yayın durumu, tarih
- **Proje Formu**: 
  - Temel: Başlık, slug, özet, açıklama, kategori, konum, müşteri
  - Tarihler: Başlama, bitiş tarihi
  - Görseller: Kapak görseli, galeri (maks 20)
  - Özellikler: Alan, öne çıkar checkbox
  - SEO ve çeviri

#### Haberler (/admin/news)
- **Liste**: Başlık, kategori, yayın tarihi, durum
- **Planlı Yayın**: Gelecek tarihli haberler ayrı sekme
- **Haber Formu**: Başlık, özet, içerik (rich-text), kapak görseli, kategori, etiketler

### Medya Yönetimi (/admin/media)
- **Grid Görünümü**: Küçük resim, dosya adı, boyut, tarih
- **Tablo Görünümü**: Detaylı bilgiler, kullanım yerleri
- **Filtreler**: Dosya türü (görsel/belge), boyut, tarih, kullanılmayan
- **Yükleme**: Sürükle-bırak, çoklu seçim, otomatik WebP dönüşümü
- **Düzenleme**: Alt metin, etiketler, kırpma/odak noktası ayarı
- **Kullanım Analizi**: Nerede kullanıldığı, değiştirme uyarısı

### Referanslar (/admin/references)
- **Konfigürasyon**: Sayfa başlığı, giriş metni, layout (grid/slider), otoplay ayarları
- **Referans Kartları**: Şirket, sektör, logo, alıntı, web sitesi
- **Sıralama**: Sürükle-bırak ile sıra değiştirme

### Ayarlar (/admin/settings)
#### Genel
- **Şirket Bilgileri**: Ad, hakkında, misyon, vizyon
- **İletişim**: Adres, telefon, e-posta, harita embed
- **Sosyal Medya**: Facebook, Instagram, Twitter, LinkedIn, YouTube URL'leri

#### Navigasyon
- **Üst Menü**: Sürükle-bırak menü düzenleyici
- **Alt Menü**: Footer linkleri, kategori gruplaması

#### Dil ve Yerelleştirme
- **Varsayılan Dil**: TR
- **Aktif Diller**: TR (zorunlu), EN (isteğe bağlı)
- **Çeviri Durumu**: Eksik çeviriler raporu

#### Yedekleme
- **Otomatik Yedekleme**: Günlük, haftalık ayarları
- **Manuel Yedek**: Tüm içerik + medya export
- **Geri Yükleme**: Yedek dosyasından import

### Raporlar (/admin/reports)
- **İçerik Analizi**: 
  - Boş/eksik içerik raporu
  - SEO eksiklikleri (meta eksik, kısa açıklama)
  - Çeviri durumu (TR'de var EN'de yok)
- **Medya Analizi**: Kullanılmayan dosyalar, büyük dosyalar
- **Link Kontrolü**: Kırık iç/dış linkler
- **Aktivite Günlüğü**: Kullanıcı işlemleri, sistem olayları

## 4) ROL & İZİN MATRİSİ

| İşlem | Admin | Editor | Media Manager | Viewer |
|-------|-------|--------|---------------|--------|
| Dashboard görüntüleme | ✅ | ✅ | ✅ | ✅ |
| İçerik listeleme | ✅ | ✅ | ❌ | ✅ |
| İçerik oluşturma | ✅ | ✅ | ❌ | ❌ |
| İçerik düzenleme | ✅ | ✅ | ❌ | ❌ |
| İçerik silme | ✅ | ❌ | ❌ | ❌ |
| İçerik yayınlama | ✅ | ✅ | ❌ | ❌ |
| Planlı yayın | ✅ | ✅ | ❌ | ❌ |
| Revizyon görüntüleme | ✅ | ✅ | ❌ | ✅ |
| Rollback işlemi | ✅ | ❌ | ❌ | ❌ |
| Medya yükleme | ✅ | ✅ | ✅ | ❌ |
| Medya düzenleme | ✅ | ✅ | ✅ | ❌ |
| Medya silme | ✅ | ❌ | ✅ | ❌ |
| Ayarlar düzenleme | ✅ | ❌ | ❌ | ❌ |
| Kullanıcı yönetimi | ✅ | ❌ | ❌ | ❌ |
| Sistem yedekleme | ✅ | ❌ | ❌ | ❌ |
| Raporlara erişim | ✅ | ✅ | ❌ | ✅ |

### Onay Gereken İşlemler
- **İçerik Silme**: Admin onayı + aktivite günlüğü
- **Toplu İşlemler**: 10+ içerik için onay
- **Rollback**: Admin onayı + değişiklik özeti
- **Medya Silme**: Kullanım kontrolü + onay
- **Ayar Değişikliği**: Kritik ayarlar için ikili onay

## 5) VALİDASYON KURALLARI

### Genel Kurallar
- **Başlık**: Zorunlu, min 3 max 120 karakter
- **Slug**: Otomatik oluştur, Türkçe karakter normalize et, benzersiz kontrol
- **Özet/Excerpt**: Maks 280 karakter
- **Meta Başlık**: Maks 60 karakter
- **Meta Açıklama**: Maks 160 karakter
- **Galeri**: En fazla 20 görsel
- **Rich Text**: XSS temizleme, izinli HTML etiketleri

### İçerik Durumu
```javascript
// Scheduled content validation
if (status === 'scheduled') {
  if (!publishedAt || new Date(publishedAt) <= new Date()) {
    throw new Error('Planlı yayın tarihi gelecekte olmalı');
  }
}

// Publication validation  
if (status === 'published') {
  if (!title || !content) {
    throw new Error('Başlık ve içerik yayın için zorunlu');
  }
  if (locale === 'tr' && !meta.title) {
    throw new Error('TR içerik için SEO başlığı zorunlu');
  }
}
```

### Medya Validasyonu
- **Dosya Türü**: Beyaz liste (jpg, jpeg, png, webp, pdf, doc, docx)
- **Dosya Boyutu**: Maks 10MB görsel, maks 25MB belge
- **Görsel Boyut**: Min 300x300, maks 4000x4000 piksel
- **Alt Metin**: Görsellar için zorunlu (yoksa başlıktan otomatik)

### Güvenlik
```javascript
// XSS Prevention
function sanitizeContent(content) {
  const allowedTags = ['p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'img'];
  return DOMPurify.sanitize(content, { ALLOWED_TAGS: allowedTags });
}

// File type validation
function validateFileType(file) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
  return allowedTypes.includes(file.type);
}
```

## 6) ÖRNEK SEED VERİLER

### Pages Seed Data
```json
[
  {
    "id": "page-1",
    "title": "Ana Sayfa",
    "slug": "anasayfa", 
    "pageType": "anasayfa",
    "sections": [
      {
        "type": "hero",
        "order": 1,
        "content": {
          "title": "Türkiye'nin Güvenilir İnşaat Ortağı",
          "subtitle": "30 yıllık tecrübemizle, konut, ticari ve endüstriyel projelerde kaliteli çözümler sunuyoruz.",
          "backgroundImage": "/uploads/hero-bg.jpg",
          "ctaText": "Projelerimizi İnceleyin",
          "ctaLink": "/projeler"
        }
      },
      {
        "type": "stats",
        "order": 2,
        "content": {
          "items": [
            {"title": "Tamamlanan Proje", "value": "150+", "icon": "building"},
            {"title": "Yıllık Tecrübe", "value": "30+", "icon": "calendar"},
            {"title": "Mutlu Müşteri", "value": "500+", "icon": "users"}
          ]
        }
      }
    ],
    "meta": {
      "title": "Netro İnşaat - Türkiye'nin Güvenilir İnşaat Ortağı",
      "description": "30 yıllık tecrübemizle konut, ticari ve endüstriyel projelerde kaliteli çözümler. İstanbul, Ankara, İzmir'de hizmet veriyoruz.",
      "ogImage": "/uploads/og-home.jpg"
    },
    "locale": "tr",
    "status": "published",
    "publishedAt": "2024-01-01T00:00:00Z"
  },
  {
    "id": "page-2", 
    "title": "Hakkımızda",
    "slug": "hakkimizda",
    "pageType": "kurumsal",
    "sections": [
      {
        "type": "text",
        "order": 1,
        "content": {
          "title": "Netro İnşaat Hakkında",
          "content": "<p>1994 yılında kurulan Netro İnşaat, Türkiye inşaat sektöründe güvenilir bir isim olarak 30 yıldır hizmet vermektedir. Konut, ticari ve endüstriyel projeler olmak üzere geniş bir yelpazede faaliyet gösteren firmamız, kaliteli iş anlayışı ve müşteri memnuniyetini ön planda tutar.</p>"
        }
      }
    ],
    "locale": "tr",
    "status": "published"
  },
  {
    "id": "page-3",
    "title": "Home",
    "slug": "home",
    "pageType": "anasayfa", 
    "sections": [
      {
        "type": "hero",
        "order": 1,
        "content": {
          "title": "Turkey's Trusted Construction Partner",
          "subtitle": "With 30 years of experience, we provide quality solutions in residential, commercial and industrial projects.",
          "backgroundImage": "/uploads/hero-bg.jpg",
          "ctaText": "View Our Projects",
          "ctaLink": "/en/projects"
        }
      }
    ],
    "meta": {
      "title": "Netro Construction - Turkey's Trusted Construction Partner",
      "description": "Quality solutions in residential, commercial and industrial projects with 30 years of experience. Serving in Istanbul, Ankara, Izmir."
    },
    "locale": "en",
    "status": "published"
  }
]
```

### Projects Seed Data
```json
[
  {
    "id": "project-1",
    "title": "Göl Ankara Lüks Villaları",
    "slug": "gol-ankara-luks-villalari",
    "summary": "150.000 m² alanda, 85 lüks villadan oluşan prestijli konut projesi",
    "description": "21 metrelik geniş bulvara sahip Göl Ankara, modern mimarisi ve çevreci yaklaşımıyla dikkat çeken bir proje. Sosyal yaşam alanları, spor tesisleri ve yeşil alanlarıyla tamamlayıcı bir yaşam konsepti sunar.",
    "category": "konut",
    "location": "Ankara, Türkiye", 
    "client": "Özel Yatırımcı",
    "projectStatus": "devam",
    "startDate": "2023-03-01",
    "endDate": "2024-12-01",
    "coverImage": "/uploads/projects/gol-ankara-cover.jpg",
    "gallery": [
      "/uploads/projects/gol-ankara-1.jpg",
      "/uploads/projects/gol-ankara-2.jpg",
      "/uploads/projects/gol-ankara-3.jpg"
    ],
    "tags": ["villa", "lüks", "ankara", "konut"],
    "area": "150.000 m²",
    "featured": true,
    "meta": {
      "title": "Göl Ankara Lüks Villaları - Netro İnşaat",
      "description": "Ankara'da 150.000 m² alanda 85 lüks villadan oluşan prestijli konut projesi. Modern mimari ve çevreci yaklaşım.",
      "ogImage": "/uploads/projects/gol-ankara-cover.jpg"
    },
    "locale": "tr",
    "status": "published",
    "publishedAt": "2024-01-15T10:00:00Z"
  },
  {
    "id": "project-2",
    "title": "Metropol AVM",
    "slug": "metropol-avm",
    "summary": "50.000 m² kapalı alana sahip modern alışveriş merkezi",
    "description": "İstanbul'un en işlek caddelerinden birinde konumlanan Metropol AVM, 150 mağaza kapasitesi, sinema salonu ve food court alanıyla modern yaşamın merkezi.",
    "category": "ticari",
    "location": "İstanbul, Türkiye",
    "client": "Metropol Yatırım A.Ş.",
    "projectStatus": "tamamlandi",
    "startDate": "2020-01-01", 
    "endDate": "2022-06-01",
    "coverImage": "/uploads/projects/metropol-cover.jpg",
    "gallery": [
      "/uploads/projects/metropol-1.jpg",
      "/uploads/projects/metropol-2.jpg"
    ],
    "tags": ["avm", "ticari", "istanbul", "alışveriş"],
    "area": "50.000 m²",
    "featured": true,
    "locale": "tr",
    "status": "published"
  },
  {
    "id": "project-3",
    "title": "Future Tech Fabrikası", 
    "slug": "future-tech-fabrikasi",
    "summary": "Teknoloji üretimi için tasarlanan 25.000 m² endüstriyel tesis",
    "description": "Çevre dostu üretim teknolojileri ve enerji verimliliği ön planda tutularak tasarlanan modern fabrika kompleksi.",
    "category": "altyapi",
    "location": "Kocaeli, Türkiye",
    "client": "Future Tech Ltd.",
    "projectStatus": "devam",
    "startDate": "2024-01-01",
    "endDate": "2024-10-01", 
    "coverImage": "/uploads/projects/future-tech-cover.jpg",
    "area": "25.000 m²",
    "featured": false,
    "locale": "tr", 
    "status": "scheduled",
    "publishedAt": "2024-02-01T09:00:00Z"
  }
]
```

### News Seed Data
```json
[
  {
    "id": "news-1",
    "title": "Netro İnşaat Sürdürülebilirlik Ödülü Aldı",
    "slug": "netro-insaat-surdurulebilirlik-odulu-aldi",
    "excerpt": "Çevre dostu inşaat uygulamaları ve yenilikçi yaklaşımımız ile 2024 Sürdürülebilir İnşaat Ödülü'ne layık görüldük.",
    "content": "<p>Netro İnşaat olarak, çevre bilinci ve sürdürülebilir inşaat uygulamalarındaki öncü çalışmalarımız sonucunda 2024 Sürdürülebilir İnşaat Ödülü'nü aldık.</p><p>Bu ödül, şirketimizin çevre dostu malzeme kullanımı, enerji verimli tasarımlar ve atık yönetimi konularındaki başarılı projelerinin takdiridir.</p>",
    "coverImage": "/uploads/news/sustainability-award.jpg",
    "category": "Ödül",
    "tags": ["ödül", "sürdürülebilirlik", "çevre", "başarı"],
    "publishedAt": "2024-01-10T14:30:00Z",
    "meta": {
      "title": "Netro İnşaat Sürdürülebilirlik Ödülü - Çevre Dostu İnşaat",
      "description": "Netro İnşaat çevre dostu uygulamaları ile 2024 Sürdürülebilir İnşaat Ödülü'nü kazandı. Detaylar haberimizde."
    },
    "locale": "tr",
    "status": "published"
  },
  {
    "id": "news-2", 
    "title": "Yeni Teknoloji Merkezi Projesi Başlıyor",
    "slug": "yeni-teknoloji-merkezi-projesi-basliyor",
    "excerpt": "İzmir'de 30.000 m² alanda inşa edilecek Teknoloji Merkezi projesi için temel atma töreni gerçekleştirildi.",
    "content": "<p>İzmir Teknoloji Geliştirme Bölgesi'nde hayata geçireceğimiz yeni projemiz, bölgenin en büyük teknoloji merkezi olacak.</p><p>Proje kapsamında R&D laboratuvarları, ofis alanları ve konferans salonları yer alacak.</p>",
    "coverImage": "/uploads/news/tech-center.jpg", 
    "category": "Proje",
    "tags": ["teknoloji", "izmir", "yeni proje", "temel atma"],
    "publishedAt": "2024-01-05T11:00:00Z",
    "locale": "tr",
    "status": "published"
  },
  {
    "id": "news-3",
    "title": "2024 İlk Çeyrek Hedefleri",
    "slug": "2024-ilk-ceyrek-hedefleri", 
    "excerpt": "2024 yılının ilk çeyreğinde tamamlamayı planladığımız projeler ve yeni hedeflerimiz.",
    "content": "<p>2024 yılına güçlü bir başlangıç yapan Netro İnşaat, ilk çeyrek hedeflerini açıkladı.</p><p>Bu haberde detaylı bilgileri paylaşacağız...</p>",
    "category": "Duyuru",
    "tags": ["2024", "hedefler", "planlama"],
    "publishedAt": "2024-02-15T10:00:00Z",
    "locale": "tr", 
    "status": "scheduled"
  }
]
```

### References Seed Data
```json
[
  {
    "id": "ref-1",
    "companyName": "Akbank T.A.Ş.",
    "sector": "Bankacılık",
    "logo": "/uploads/references/akbank-logo.png",
    "quote": "Netro İnşaat ile çalıştığımız projede profesyonel yaklaşım ve zamanında teslimat bizi çok memnun etti.",
    "website": "https://www.akbank.com",
    "order": 1,
    "locale": "tr",
    "status": "published"
  },
  {
    "id": "ref-2", 
    "companyName": "Turkcell Teknoloji",
    "sector": "Telekomünikasyon",
    "logo": "/uploads/references/turkcell-logo.png", 
    "quote": "Teknoloji merkezimizin yapımında gösterdikleri özen ve kalite anlayışı için teşekkür ederiz.",
    "website": "https://www.turkcell.com.tr",
    "order": 2,
    "locale": "tr",
    "status": "published"
  },
  {
    "id": "ref-3",
    "companyName": "Mercedes-Benz Türk",
    "sector": "Otomotiv", 
    "logo": "/uploads/references/mercedes-logo.png",
    "quote": "Fabrika binalarımızın inşaatında international standartları yakaladılar.",
    "website": "https://www.mercedes-benz.com.tr", 
    "order": 3,
    "locale": "tr",
    "status": "published"
  }
]
```

### Media Library Seed Data
```json
[
  {
    "id": "media-1",
    "fileName": "hero-bg.jpg",
    "originalName": "ana-sayfa-hero.jpg", 
    "url": "/uploads/original/hero-bg.jpg",
    "webpUrl": "/uploads/webp/hero-bg.webp",
    "thumbnails": {
      "sm": "/uploads/thumbs/sm_hero-bg.webp",
      "md": "/uploads/thumbs/md_hero-bg.webp", 
      "lg": "/uploads/thumbs/lg_hero-bg.webp"
    },
    "alt": "Netro İnşaat ana sayfa hero görseli - modern binalar",
    "width": 1920,
    "height": 1080,
    "sizeKB": 850,
    "mimeType": "image/jpeg",
    "focalPoint": {"x": 0.5, "y": 0.3},
    "tags": ["hero", "ana sayfa", "building"],
    "usedIn": ["page-1", "page-3"],
    "createdAt": "2024-01-01T10:00:00Z"
  },
  {
    "id": "media-2",
    "fileName": "gol-ankara-cover.jpg",
    "originalName": "gol-ankara-kapak.jpg",
    "url": "/uploads/original/gol-ankara-cover.jpg", 
    "webpUrl": "/uploads/webp/gol-ankara-cover.webp",
    "alt": "Göl Ankara Lüks Villaları proje kapak görseli",
    "width": 1200,
    "height": 800,
    "sizeKB": 420,
    "mimeType": "image/jpeg",
    "tags": ["proje", "villa", "ankara"],
    "usedIn": ["project-1"],
    "createdAt": "2024-01-15T08:00:00Z"
  }
]
```

## 7) UYGULAMA NOTLARI

### Slug Üretimi
```javascript
function generateSlug(title, locale = 'tr') {
  const turkishMap = {
    'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
    'Ç': 'c', 'Ğ': 'g', 'I': 'i', 'İ': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u'
  };
  
  let slug = title.toLowerCase();
  
  // Turkish character normalization
  for (let [turkish, english] of Object.entries(turkishMap)) {
    slug = slug.replace(new RegExp(turkish, 'g'), english);
  }
  
  slug = slug
    .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Remove multiple hyphens
    .trim('-'); // Trim hyphens from ends
    
  return slug;
}

// Unique slug check
async function ensureUniqueSlug(slug, collection, id = null) {
  let uniqueSlug = slug;
  let counter = 1;
  
  while (await checkSlugExists(uniqueSlug, collection, id)) {
    uniqueSlug = `${slug}-${counter}`;
    counter++;
  }
  
  return uniqueSlug;
}
```

### Planlı Yayın Sistemi
```javascript
// Cron job for scheduled publishing
const cron = require('node-cron');

cron.schedule('*/5 * * * *', async () => { // Every 5 minutes
  const now = new Date();
  
  // Find scheduled content ready to publish
  const scheduledContent = await db.select()
    .from(pages)
    .where(
      and(
        eq(pages.status, 'scheduled'),
        lte(pages.publishedAt, now)
      )
    );
    
  // Publish each item
  for (const item of scheduledContent) {
    await db.update(pages)
      .set({ status: 'published' })
      .where(eq(pages.id, item.id));
      
    // Update sitemap and RSS
    await updateSitemap();
    await updateRSSFeed();
    
    // Log activity
    await logActivity('system', 'publish', 'page', item.id);
  }
});
```

### Versiyonlama Sistemi
```javascript
// Revision tracking
const revisions = pgTable("revisions", {
  id: varchar("id").primaryKey(),
  contentType: text("content_type").notNull(), // 'page', 'project', 'news'
  contentId: varchar("content_id").notNull(),
  data: json("data").notNull(), // Complete content snapshot
  userId: varchar("user_id").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`)
});

async function createRevision(contentType, contentId, data, userId) {
  await db.insert(revisions).values({
    id: randomUUID(),
    contentType,
    contentId,
    data,
    userId
  });
}

async function rollback(contentType, contentId, revisionId) {
  const revision = await db.select()
    .from(revisions)
    .where(eq(revisions.id, revisionId))
    .limit(1);
    
  if (revision.length === 0) {
    throw new Error('Revision not found');
  }
  
  const { data } = revision[0];
  
  // Restore content
  await db.update(getTableByType(contentType))
    .set({ ...data, updatedAt: new Date() })
    .where(eq(getTableByType(contentType).id, contentId));
    
  // Create new revision for rollback
  await createRevision(contentType, contentId, data, 'system-rollback');
}
```

### Sitemap ve RSS Güncelleme
```javascript
async function updateSitemap() {
  const publishedPages = await db.select()
    .from(pages)
    .where(eq(pages.status, 'published'));
    
  const publishedProjects = await db.select()
    .from(projects) 
    .where(eq(projects.status, 'published'));
    
  const publishedNews = await db.select()
    .from(news)
    .where(eq(news.status, 'published'));

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publishedPages.map(page => `
  <url>
    <loc>https://netro.com/${page.slug}</loc>
    <lastmod>${page.updatedAt.toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('')}
${publishedProjects.map(project => `
  <url>
    <loc>https://netro.com/projeler/${project.slug}</loc>
    <lastmod>${project.updatedAt.toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`).join('')}
${publishedNews.map(newsItem => `
  <url>
    <loc>https://netro.com/haberler/${newsItem.slug}</loc>
    <lastmod>${newsItem.updatedAt.toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`).join('')}
</urlset>`;

  await fs.writeFile('public/sitemap.xml', sitemap);
}

async function updateRSSFeed() {
  const latestNews = await db.select()
    .from(news)
    .where(eq(news.status, 'published'))
    .orderBy(desc(news.publishedAt))
    .limit(20);

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Netro İnşaat - Haberler</title>
    <description>Netro İnşaat şirket haberleri ve duyuruları</description>
    <link>https://netro.com</link>
    <language>tr</language>
    ${latestNews.map(item => `
    <item>
      <title>${item.title}</title>
      <description>${item.excerpt}</description>
      <link>https://netro.com/haberler/${item.slug}</link>
      <pubDate>${item.publishedAt.toUTCString()}</pubDate>
      <guid>https://netro.com/haberler/${item.slug}</guid>
    </item>`).join('')}
  </channel>
</rss>`;

  await fs.writeFile('public/rss.xml', rss);
}
```

### Medya İşleme
```javascript
const sharp = require('sharp');

async function processUploadedImage(file) {
  const originalPath = `uploads/original/${file.filename}`;
  const webpPath = `uploads/webp/${file.filename.replace(/\.[^/.]+$/, ".webp")}`;
  
  // Convert to WebP
  await sharp(file.path)
    .webp({ quality: 85 })
    .toFile(webpPath);
    
  // Generate thumbnails
  const sizes = { sm: 300, md: 600, lg: 1200 };
  const thumbnails = {};
  
  for (const [size, width] of Object.entries(sizes)) {
    const thumbPath = `uploads/thumbs/${size}_${file.filename.replace(/\.[^/.]+$/, ".webp")}`;
    
    await sharp(file.path)
      .resize(width, null, { withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(thumbPath);
      
    thumbnails[size] = thumbPath;
  }
  
  // Get image metadata
  const metadata = await sharp(file.path).metadata();
  
  return {
    originalUrl: originalPath,
    webpUrl: webpPath, 
    thumbnails,
    width: metadata.width,
    height: metadata.height,
    sizeKB: Math.round(file.size / 1024)
  };
}
```

Bu kapsamlı CMS mimarisi, mevcut sitenizin tüm ihtiyaçlarını karşılayacak ve gelecekteki büyüme için esneklik sağlayacak şekilde tasarlanmıştır.