import { useQuery } from "@tanstack/react-query";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Building2, 
  Newspaper, 
  Image, 
  Calendar, 
  TrendingUp,
  Users,
  Clock
} from "lucide-react";
import { Link } from "wouter";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

interface DashboardStats {
  totalPages: number;
  publishedPages: number;
  draftPages: number;
  totalProjects: number;
  publishedProjects: number;
  featuredProjects: number;
  totalNews: number;
  publishedNews: number;
  scheduledNews: number;
  totalMedia: number;
  mediaSize: number;
  updatedToday: number;
}

interface ActivityLogEntry {
  id: string;
  userId: string;
  action: string;
  contentType: string;
  contentId?: string;
  description?: string;
  createdAt: string;
}

interface DashboardData {
  stats: DashboardStats;
  recentActivity: ActivityLogEntry[];
  scheduledContent: any[];
}

export default function CMSDashboard() {
  const { user, logout } = useAdminAuth();

  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/cms/dashboard"],
    enabled: !!user,
  });

  if (!user) {
    return <div>Loading...</div>;
  }

  if (isLoading || !dashboardData) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">CMS Dashboard</h1>
          <Button onClick={logout} variant="outline">
            Çıkış Yap
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="animate-pulse">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-6 bg-gray-300 rounded w-1/2"></div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const { stats, recentActivity, scheduledContent } = dashboardData;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">CMS Dashboard</h1>
          <p className="text-gray-600">Hoş geldiniz, {user.username}</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="gap-1">
            <Clock className="h-3 w-3" />
            {stats.updatedToday} bugün güncellendi
          </Badge>
          <Button onClick={logout} variant="outline">
            Çıkış Yap
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Toplam Sayfa</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPages}</div>
            <div className="text-xs text-muted-foreground">
              {stats.publishedPages} yayınlı, {stats.draftPages} taslak
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projeler</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProjects}</div>
            <div className="text-xs text-muted-foreground">
              {stats.featuredProjects} öne çıkan
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Haberler</CardTitle>
            <Newspaper className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalNews}</div>
            <div className="text-xs text-muted-foreground">
              {stats.scheduledNews} planlı yayın
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Medya</CardTitle>
            <Image className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalMedia}</div>
            <div className="text-xs text-muted-foreground">
              {stats.mediaSize}MB toplam boyut
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Hızlı İşlemler</CardTitle>
          <CardDescription>Sık kullanılan işlemler</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/admin/pages/new">
              <Button className="w-full" size="sm">
                <FileText className="mr-2 h-4 w-4" />
                Yeni Sayfa
              </Button>
            </Link>
            <Link href="/admin/projects/new">
              <Button className="w-full" size="sm" variant="secondary">
                <Building2 className="mr-2 h-4 w-4" />
                Yeni Proje
              </Button>
            </Link>
            <Link href="/admin/news/new">
              <Button className="w-full" size="sm" variant="secondary">
                <Newspaper className="mr-2 h-4 w-4" />
                Yeni Haber
              </Button>
            </Link>
            <Link href="/admin/media">
              <Button className="w-full" size="sm" variant="outline">
                <Image className="mr-2 h-4 w-4" />
                Medya Yükle
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Son Aktiviteler</CardTitle>
            <CardDescription>En son yapılan işlemler</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Henüz aktivite bulunmuyor
                </p>
              ) : (
                recentActivity.slice(0, 8).map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      {activity.contentType === 'page' && <FileText className="h-4 w-4 text-blue-500" />}
                      {activity.contentType === 'project' && <Building2 className="h-4 w-4 text-green-500" />}
                      {activity.contentType === 'news' && <Newspaper className="h-4 w-4 text-orange-500" />}
                      {activity.contentType === 'media' && <Image className="h-4 w-4 text-purple-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium capitalize">
                        {activity.action === 'create' && 'Oluşturuldu'}
                        {activity.action === 'update' && 'Güncellendi'}
                        {activity.action === 'delete' && 'Silindi'}
                        {activity.action === 'publish' && 'Yayınlandı'}
                        {activity.action === 'archive' && 'Arşivlendi'}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {activity.contentType === 'page' && 'Sayfa'}
                        {activity.contentType === 'project' && 'Proje'}
                        {activity.contentType === 'news' && 'Haber'}
                        {activity.contentType === 'media' && 'Medya'}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(activity.createdAt), {
                        addSuffix: true,
                        locale: tr
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Scheduled Content */}
        <Card>
          <CardHeader>
            <CardTitle>Planlı Yayınlar</CardTitle>
            <CardDescription>Yakında yayınlanacak içerikler</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledContent.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Planlı yayın bulunmuyor
                </p>
              ) : (
                scheduledContent.slice(0, 5).map((content) => (
                  <div key={content.id} className="flex items-center justify-between space-x-4">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-sm font-medium">{content.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(content.publishedAt).toLocaleDateString('tr-TR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">
                      {content.locale === 'tr' ? 'TR' : 'EN'}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">İçerik Durumu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Yayınlı</span>
                <span className="text-sm font-medium">{stats.publishedPages + stats.publishedProjects + stats.publishedNews}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Taslak</span>
                <span className="text-sm font-medium">{stats.draftPages}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Planlı</span>
                <span className="text-sm font-medium">{stats.scheduledNews}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Proje İstatistikleri</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Toplam</span>
                <span className="text-sm font-medium">{stats.totalProjects}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Yayınlı</span>
                <span className="text-sm font-medium">{stats.publishedProjects}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Öne Çıkan</span>
                <span className="text-sm font-medium">{stats.featuredProjects}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Sistem Özeti</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Toplam İçerik</span>
                <span className="text-sm font-medium">
                  {stats.totalPages + stats.totalProjects + stats.totalNews}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Medya Dosyaları</span>
                <span className="text-sm font-medium">{stats.totalMedia}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Bugün Güncellenen</span>
                <Badge variant="secondary" className="text-xs">
                  {stats.updatedToday}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}