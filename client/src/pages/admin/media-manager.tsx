import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Upload, Image as ImageIcon, Trash2, Edit, Search, Filter, X } from "lucide-react";

const pageOptions = [
  { value: 'home', label: 'Ana Sayfa' },
  { value: 'corporate', label: 'Kurumsal' },
  { value: 'projects', label: 'Projeler' },
  { value: 'activities', label: 'Faaliyetlerimiz' },
  { value: 'references', label: 'Referanslar' },
  { value: 'news', label: 'Haberler' },
  { value: 'contact', label: 'İletişim' },
];

interface MediaFile {
  id: string;
  fileName: string;
  filePath: string;
  fileType: string;
  fileSize: string;
  altText: string;
  pageKey: string;
  usageContext: string;
  uploadedAt: string;
}

export function AdminMediaManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [uploadDialog, setUploadDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPage, setFilterPage] = useState<string>("");

  const { data: mediaFiles, isLoading } = useQuery({
    queryKey: ['/api/admin/media'],
    queryFn: () => fetch('/api/admin/media', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
      }
    }).then(res => res.json())
  });

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch('/api/admin/media/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Başarılı",
        description: "Dosya yüklendi",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/media'] });
      setUploadDialog(false);
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Dosya yüklenirken hata oluştu",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await fetch(`/api/admin/media/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error('Update failed');
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Başarılı",
        description: "Dosya bilgileri güncellendi",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/media'] });
      setEditDialog(false);
      setSelectedFile(null);
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Güncelleme başarısız",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/media/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        }
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Başarılı",
        description: "Dosya silindi",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/media'] });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Silme işlemi başarısız",
        variant: "destructive",
      });
    },
  });

  const handleUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    uploadMutation.mutate(formData);
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData(e.currentTarget);
    const data = {
      altText: formData.get('altText'),
      pageKey: formData.get('pageKey'),
      usageContext: formData.get('usageContext'),
    };

    updateMutation.mutate({ id: selectedFile.id, data });
  };

  const filteredFiles = mediaFiles?.filter((file: MediaFile) => {
    const matchesSearch = file.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.altText?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = !filterPage || file.pageKey === filterPage;
    return matchesSearch && matchesFilter;
  }) || [];

  const formatFileSize = (bytes: string) => {
    const size = parseInt(bytes);
    if (size < 1024) return size + ' B';
    if (size < 1024 * 1024) return Math.round(size / 1024) + ' KB';
    return Math.round(size / (1024 * 1024)) + ' MB';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Medya Yönetimi</h2>
          <p className="text-muted-foreground">Görselleri ve dosyaları yönetin</p>
        </div>
        
        <Dialog open={uploadDialog} onOpenChange={setUploadDialog}>
          <DialogTrigger asChild>
            <Button className="bg-netro-primary hover:bg-netro-primary/90">
              <Upload className="w-4 h-4 mr-2" />
              Dosya Yükle
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Yeni Dosya Yükle</DialogTitle>
              <DialogDescription>
                Görsel veya dosya yükleyin ve bilgilerini girin
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <Label htmlFor="file">Dosya Seçin</Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  accept="image/*"
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="altText">Görsel Açıklaması</Label>
                <Input
                  id="altText"
                  name="altText"
                  placeholder="Görselin açıklamasını girin"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="pageKey">Sayfa</Label>
                <Select name="pageKey">
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Sayfa seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Genel</SelectItem>
                    {pageOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="usageContext">Kullanım Alanı</Label>
                <Input
                  id="usageContext"
                  name="usageContext"
                  placeholder="Örn: hero, gallery, logo"
                  className="mt-1"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setUploadDialog(false)}>
                  İptal
                </Button>
                <Button type="submit" disabled={uploadMutation.isPending}>
                  {uploadMutation.isPending ? "Yükleniyor..." : "Yükle"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Dosya adı veya açıklama ile ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={filterPage} onValueChange={setFilterPage}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sayfa filtrele" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tüm Sayfalar</SelectItem>
                  {pageOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {(searchTerm || filterPage) && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setFilterPage("");
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Media Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <p>Medya dosyaları yükleniyor...</p>
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="text-center py-12">
          <ImageIcon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {searchTerm || filterPage ? "Filtre kriterlerine uygun dosya bulunamadı" : "Henüz dosya yüklenmemiş"}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredFiles.map((file: MediaFile) => (
            <Card key={file.id} className="group overflow-hidden">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                {file.fileType.startsWith('image/') ? (
                  <img
                    src={file.filePath}
                    alt={file.altText}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-muted-foreground" />
                )}
              </div>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <h3 className="font-medium text-sm truncate" title={file.fileName}>
                    {file.fileName}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{formatFileSize(file.fileSize)}</span>
                    {file.pageKey && (
                      <Badge variant="outline" className="text-xs">
                        {pageOptions.find(p => p.value === file.pageKey)?.label || file.pageKey}
                      </Badge>
                    )}
                  </div>
                  {file.altText && (
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {file.altText}
                    </p>
                  )}
                  <div className="flex items-center justify-between pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedFile(file);
                        setEditDialog(true);
                      }}
                    >
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (confirm('Bu dosyayı silmek istediğinizden emin misiniz?')) {
                          deleteMutation.mutate(file.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={editDialog} onOpenChange={setEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dosya Düzenle</DialogTitle>
            <DialogDescription>
              Dosya bilgilerini güncelleyin
            </DialogDescription>
          </DialogHeader>
          {selectedFile && (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <Label htmlFor="editAltText">Görsel Açıklaması</Label>
                <Input
                  id="editAltText"
                  name="altText"
                  defaultValue={selectedFile.altText}
                  placeholder="Görselin açıklamasını girin"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="editPageKey">Sayfa</Label>
                <Select name="pageKey" defaultValue={selectedFile.pageKey}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Sayfa seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Genel</SelectItem>
                    {pageOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="editUsageContext">Kullanım Alanı</Label>
                <Input
                  id="editUsageContext"
                  name="usageContext"
                  defaultValue={selectedFile.usageContext}
                  placeholder="Örn: hero, gallery, logo"
                  className="mt-1"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setEditDialog(false);
                    setSelectedFile(null);
                  }}
                >
                  İptal
                </Button>
                <Button type="submit" disabled={updateMutation.isPending}>
                  {updateMutation.isPending ? "Güncelleniyor..." : "Güncelle"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}