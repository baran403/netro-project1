import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { 
  FileText, 
  Image, 
  Settings, 
  LogOut, 
  Home, 
  Building2, 
  Users, 
  MessageSquare,
  Newspaper,
  Award,
  User,
  Calendar,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";
import { AdminContentEditor } from "./content-editor";
import { AdminMediaManager } from "./media-manager";

const pageConfigs = [
  {
    key: 'home',
    title: 'Ana Sayfa',
    description: 'Ana sayfa hero bölümü ve içerik',
    icon: Home,
    sections: ['Hero', 'Hizmetler', 'Öne Çıkan Projeler', 'İstatistikler']
  },
  {
    key: 'corporate',
    title: 'Kurumsal',
    description: 'Şirket profili, vizyon, misyon, kalite politikası',
    icon: Building2,
    sections: ['Şirket Profili', 'Vizyon & Misyon', 'Kalite Politikası', 'Yönetim Kadrosu']
  },
  {
    key: 'projects',
    title: 'Projeler',
    description: 'Devam eden ve tamamlanan projeler',
    icon: Building2,
    sections: ['Sayfa Başlığı', 'Açıklama', 'Filtre Seçenekleri', 'Proje Kartları']
  },
  {
    key: 'activities',
    title: 'Faaliyetlerimiz',
    description: 'Hizmet alanları ve faaliyet kategorileri',
    icon: Settings,
    sections: ['Ana Başlık', 'Hizmet Kategorileri', 'Detay Sayfaları']
  },
  {
    key: 'references',
    title: 'Referanslar',
    description: 'Müşteri referansları ve başarılar',
    icon: Award,
    sections: ['Sayfa Başlığı', 'Referans Kartları', 'Kategoriler', 'Düzen Ayarları']
  },
  {
    key: 'news',
    title: 'Haberler',
    description: 'Haberler ve duyurular',
    icon: Newspaper,
    sections: ['Sayfa Başlığı', 'Haber Listesi', 'Kategoriler', 'Detay Sayfaları']
  },
  {
    key: 'contact',
    title: 'İletişim',
    description: 'İletişim bilgileri ve form',
    icon: MessageSquare,
    sections: ['İletişim Bilgileri', 'Harita', 'İletişim Formu', 'Sosyal Medya']
  }
];

export function AdminDashboard() {
  const { session, logout } = useAdminAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPage, setSelectedPage] = useState<string | null>(null);

  const { data: siteContent, isLoading } = useQuery({
    queryKey: ['/api/admin/content'],
    queryFn: async () => {
      const response = await fetch('/api/admin/content', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch content');
      }
      return response.json();
    }
  });

  const { data: mediaFiles } = useQuery({
    queryKey: ['/api/admin/media'],
    queryFn: async () => {
      const response = await fetch('/api/admin/media', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch media');
      }
      return response.json();
    }
  });

  if (selectedPage) {
    return (
      <AdminContentEditor 
        pageKey={selectedPage}
        onBack={() => setSelectedPage(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-netro-primary rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-lg text-netro-dark">Admin Panel</h1>
                <p className="text-sm text-muted-foreground">Netro İnşaat Grubu</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <User className="w-4 h-4" />
              <span>Hoş geldin, {session?.username}</span>
            </div>
            <Link href="/admin/cms">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                <ArrowRight className="w-4 h-4 mr-2" />
                Yeni CMS Panel
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={logout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Çıkış
            </Button>
          </div>
        </div>
      </header>

      <div className="px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Genel Bakış</TabsTrigger>
            <TabsTrigger value="content">İçerik Yönetimi</TabsTrigger>
            <TabsTrigger value="media">Medya Yönetimi</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Toplam Sayfa</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{pageConfigs.length}</div>
                  <p className="text-xs text-muted-foreground">Yönetilebilir sayfa</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">İçerik Girişi</CardTitle>
                  <Settings className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{siteContent?.length || 0}</div>
                  <p className="text-xs text-muted-foreground">Düzenlenmiş sayfa</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Medya Dosyası</CardTitle>
                  <Image className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mediaFiles?.length || 0}</div>
                  <p className="text-xs text-muted-foreground">Yüklenmiş dosya</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Son Güncelleme</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Bugün</div>
                  <p className="text-xs text-muted-foreground">Sistem durumu</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Sayfa Durumu</CardTitle>
                <CardDescription>
                  Her sayfanın içerik durumu ve son güncelleme bilgisi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {pageConfigs.map((page) => {
                    const pageContent = siteContent?.find((content: any) => content.pageKey === page.key);
                    const hasContent = !!pageContent;
                    
                    return (
                      <div key={page.key} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <page.icon className="w-5 h-5 text-netro-primary" />
                          <div>
                            <p className="font-medium text-sm">{page.title}</p>
                            <p className="text-xs text-muted-foreground">{page.sections.length} bölüm</p>
                          </div>
                        </div>
                        <Badge variant={hasContent ? "default" : "secondary"}>
                          {hasContent ? "Düzenli" : "Boş"}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pageConfigs.map((page) => {
                const pageContent = siteContent?.find((content: any) => content.pageKey === page.key);
                const hasContent = !!pageContent;
                
                return (
                  <Card key={page.key} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <page.icon className="w-5 h-5 text-netro-primary" />
                          <CardTitle className="text-lg">{page.title}</CardTitle>
                        </div>
                        <Badge variant={hasContent ? "default" : "secondary"}>
                          {hasContent ? "Düzenli" : "Boş"}
                        </Badge>
                      </div>
                      <CardDescription>{page.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm font-medium mb-1">Bölümler:</p>
                          <div className="flex flex-wrap gap-1">
                            {page.sections.map((section) => (
                              <Badge key={section} variant="outline" className="text-xs">
                                {section}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button 
                          onClick={() => setSelectedPage(page.key)}
                          className="w-full"
                          variant={hasContent ? "default" : "outline"}
                        >
                          {hasContent ? "Düzenle" : "İçerik Ekle"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="media">
            <AdminMediaManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}