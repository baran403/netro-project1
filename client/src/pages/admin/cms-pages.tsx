import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { 
  FileText, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye,
  Globe,
  Calendar,
  Filter
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

interface Page {
  id: string;
  title: string;
  slug: string;
  pageType: string;
  locale: string;
  status: string;
  publishedAt?: string;
  updatedAt: string;
}

export default function CMSPages() {
  const { user } = useAdminAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [localeFilter, setLocaleFilter] = useState("all");
  const [pageTypeFilter, setPageTypeFilter] = useState("all");

  const { data: pages = [], isLoading } = useQuery<Page[]>({
    queryKey: ["/api/cms/pages"],
    enabled: !!user,
  });

  const deletePageMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest(`/api/cms/pages/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cms/pages"] });
      toast({
        title: "Başarılı",
        description: "Sayfa arşivlendi",
      });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Sayfa arşivlenemedi",
        variant: "destructive",
      });
    },
  });

  const filteredPages = pages.filter((page) => {
    const matchesSearch = page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         page.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || page.status === statusFilter;
    const matchesLocale = localeFilter === "all" || page.locale === localeFilter;
    const matchesPageType = pageTypeFilter === "all" || page.pageType === pageTypeFilter;
    
    return matchesSearch && matchesStatus && matchesLocale && matchesPageType;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge variant="default">Yayınlı</Badge>;
      case "draft":
        return <Badge variant="secondary">Taslak</Badge>;
      case "scheduled":
        return <Badge variant="outline">Planlı</Badge>;
      case "archived":
        return <Badge variant="destructive">Arşivli</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPageTypeLabel = (pageType: string) => {
    const types: Record<string, string> = {
      "anasayfa": "Ana Sayfa",
      "kurumsal": "Kurumsal",
      "faaliyet-alanlari": "Faaliyet Alanları",
      "projeler": "Projeler",
      "referanslar": "Referanslar",
      "haberler": "Haberler",
      "iletisim": "İletişim"
    };
    return types[pageType] || pageType;
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sayfa Yönetimi</h1>
          <p className="text-muted-foreground">
            Web sitesi sayfalarınızı oluşturun ve düzenleyin
          </p>
        </div>
        <Link href="/admin/pages/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Yeni Sayfa
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filtreler</CardTitle>
          <CardDescription>Sayfaları filtrelemek için aşağıdaki seçenekleri kullanın</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Sayfa ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Durum" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Durumlar</SelectItem>
                <SelectItem value="published">Yayınlı</SelectItem>
                <SelectItem value="draft">Taslak</SelectItem>
                <SelectItem value="scheduled">Planlı</SelectItem>
                <SelectItem value="archived">Arşivli</SelectItem>
              </SelectContent>
            </Select>
            <Select value={localeFilter} onValueChange={setLocaleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Dil" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Diller</SelectItem>
                <SelectItem value="tr">Türkçe</SelectItem>
                <SelectItem value="en">İngilizce</SelectItem>
              </SelectContent>
            </Select>
            <Select value={pageTypeFilter} onValueChange={setPageTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Sayfa Türü" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Türler</SelectItem>
                <SelectItem value="anasayfa">Ana Sayfa</SelectItem>
                <SelectItem value="kurumsal">Kurumsal</SelectItem>
                <SelectItem value="faaliyet-alanlari">Faaliyet Alanları</SelectItem>
                <SelectItem value="projeler">Projeler</SelectItem>
                <SelectItem value="referanslar">Referanslar</SelectItem>
                <SelectItem value="haberler">Haberler</SelectItem>
                <SelectItem value="iletisim">İletişim</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
                setLocaleFilter("all");
                setPageTypeFilter("all");
              }}
            >
              <Filter className="mr-2 h-4 w-4" />
              Temizle
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pages Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Sayfalar ({filteredPages.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 bg-gray-100 rounded animate-pulse"></div>
              ))}
            </div>
          ) : filteredPages.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-semibold">Sayfa bulunamadı</h3>
              <p className="mt-2 text-gray-600">
                {searchTerm || statusFilter !== "all" || localeFilter !== "all" || pageTypeFilter !== "all"
                  ? "Filtrelere uygun sayfa bulunamadı."
                  : "Henüz sayfa eklenmemiş."}
              </p>
              {!searchTerm && statusFilter === "all" && localeFilter === "all" && pageTypeFilter === "all" && (
                <Link href="/admin/pages/new">
                  <Button className="mt-4">
                    <Plus className="mr-2 h-4 w-4" />
                    İlk Sayfa Oluştur
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Tür</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Dil</TableHead>
                  <TableHead>Son Güncelleme</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPages.map((page) => (
                  <TableRow key={page.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{page.title}</div>
                        <div className="text-sm text-muted-foreground">/{page.slug}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{getPageTypeLabel(page.pageType)}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(page.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Globe className="h-3 w-3" />
                        {page.locale.toUpperCase()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {formatDistanceToNow(new Date(page.updatedAt), {
                          addSuffix: true,
                          locale: tr
                        })}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/pages/preview/${page.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Link href={`/admin/pages/edit/${page.id}`}>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Sayfayı arşivle?</AlertDialogTitle>
                              <AlertDialogDescription>
                                "{page.title}" sayfası arşivlenecek. Bu işlem geri alınabilir.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>İptal</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deletePageMutation.mutate(page.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Arşivle
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}