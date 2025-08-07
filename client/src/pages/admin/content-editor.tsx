import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save, Eye, EyeOff, Plus, Trash2, Image as ImageIcon, Loader2 } from "lucide-react";

interface AdminContentEditorProps {
  pageKey: string;
  onBack: () => void;
}

// Default content structure for each page type
const defaultPageContent = {
  home: {
    meta: { title: "Netro İnşaat Grubu", description: "Türkiye'nin önde gelen inşaat şirketi" },
    hero: {
      title: "Güvenilir İnşaat Çözümleri",
      subtitle: "Modern yaşam alanları ve endüstriyel projelerle geleceği şekillendiriyoruz",
      backgroundImage: "",
      ctaText: "Projelerimizi İnceleyin",
      ctaLink: "/projeler"
    },
    sections: []
  },
  corporate: {
    meta: { title: "Kurumsal - Netro İnşaat", description: "Şirket profili ve kurumsal bilgiler" },
    sections: [
      {
        id: "company-profile",
        type: "text-content",
        title: "Şirket Profili",
        content: "Netro İnşaat Grubu hakkında detaylı bilgi...",
        image: "",
        imageAlt: ""
      }
    ]
  },
  projects: {
    meta: { title: "Projeler - Netro İnşaat", description: "Devam eden ve tamamlanan projelerimiz" },
    sections: [
      {
        id: "page-header",
        type: "page-header",
        title: "Projelerimiz",
        content: "Kaliteli ve sürdürülebilir projelerle fark yaratıyoruz",
        settings: { showFilters: true, defaultFilter: "all" }
      }
    ]
  }
};

export function AdminContentEditor({ pageKey, onBack }: AdminContentEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [previewMode, setPreviewMode] = useState(false);

  const { data: content, isLoading } = useQuery({
    queryKey: ['/api/admin/content', pageKey],
    queryFn: async () => {
      const response = await fetch(`/api/admin/content/${pageKey}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch content');
      }
      const data = await response.json();
      return data;
    }
  });

  const updateContentMutation = useMutation({
    mutationFn: async (contentData: any) => {
      const response = await fetch(`/api/admin/content/${pageKey}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify({ content: contentData })
      });

      if (!response.ok) {
        throw new Error('Failed to update content');
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Başarılı",
        description: "İçerik güncellendi",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/content'] });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "İçerik güncellenirken hata oluştu",
        variant: "destructive",
      });
    },
  });

  const form = useForm({
    defaultValues: content?.content || defaultPageContent[pageKey as keyof typeof defaultPageContent] || { sections: [] },
  });

  // Reset form when content loads
  useEffect(() => {
    if (content?.content) {
      form.reset(content.content);
    } else {
      const defaultContent = defaultPageContent[pageKey as keyof typeof defaultPageContent];
      if (defaultContent) {
        form.reset(defaultContent);
      }
    }
  }, [content, pageKey, form]);

  const { watch, setValue, getValues } = form;
  const watchedContent = watch();

  const handleSave = () => {
    const contentData = getValues();
    updateContentMutation.mutate(contentData);
  };

  const addSection = () => {
    const sections = getValues('sections') || [];
    const newSection = {
      id: `section-${Date.now()}`,
      type: 'text-content',
      title: 'Yeni Bölüm',
      content: '',
      image: '',
      imageAlt: ''
    };
    setValue('sections', [...sections, newSection]);
  };

  const removeSection = (index: number) => {
    const sections = getValues('sections') || [];
    setValue('sections', sections.filter((_: any, i: number) => i !== index));
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const sections = [...(getValues('sections') || [])];
    if (direction === 'up' && index > 0) {
      [sections[index], sections[index - 1]] = [sections[index - 1], sections[index]];
    } else if (direction === 'down' && index < sections.length - 1) {
      [sections[index], sections[index + 1]] = [sections[index + 1], sections[index]];
    }
    setValue('sections', sections);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>İçerik yükleniyor...</p>
        </div>
      </div>
    );
  }

  const pageTitle = {
    home: 'Ana Sayfa',
    corporate: 'Kurumsal',
    projects: 'Projeler',
    activities: 'Faaliyetlerimiz',
    references: 'Referanslar',
    news: 'Haberler',
    contact: 'İletişim'
  }[pageKey] || pageKey;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Geri
            </Button>
            <div>
              <h1 className="font-semibold text-lg text-netro-dark">{pageTitle} - İçerik Editörü</h1>
              <p className="text-sm text-muted-foreground">Sayfa içeriğini düzenleyin</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPreviewMode(!previewMode)}
            >
              {previewMode ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
              {previewMode ? 'Düzenleme' : 'Önizleme'}
            </Button>
            
            <Button 
              onClick={handleSave}
              disabled={updateContentMutation.isPending}
              className="bg-netro-primary hover:bg-netro-primary/90"
            >
              {updateContentMutation.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              Kaydet
            </Button>
          </div>
        </div>
      </header>

      <div className="px-6 py-6">
        {previewMode ? (
          <Card>
            <CardHeader>
              <CardTitle>Önizleme Modu</CardTitle>
              <CardDescription>Bu sayfa ziyaretçilere böyle görünecek</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                {watchedContent.hero && (
                  <div className="bg-gradient-to-r from-netro-primary to-netro-secondary text-white p-8 rounded-lg mb-6">
                    <h1 className="text-3xl font-bold mb-4 text-white">{watchedContent.hero.title}</h1>
                    {watchedContent.hero.subtitle && (
                      <p className="text-lg opacity-90 text-white">{watchedContent.hero.subtitle}</p>
                    )}
                  </div>
                )}
                
                {watchedContent.sections?.map((section: any, index: number) => (
                  <div key={section.id} className="mb-8 p-4 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
                    {section.image && (
                      <img src={section.image} alt={section.imageAlt} className="w-full max-w-md mb-4 rounded" />
                    )}
                    <div className="whitespace-pre-line">{section.content}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <Form {...form}>
              {/* Meta Information */}
              {watchedContent.meta && (
                <Card>
                  <CardHeader>
                    <CardTitle>Sayfa Meta Bilgileri</CardTitle>
                    <CardDescription>SEO ve tarayıcı başlığı için kullanılır</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      name="meta.title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sayfa Başlığı</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Sayfa başlığını girin" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      name="meta.description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sayfa Açıklaması</FormLabel>
                          <FormControl>
                            <Textarea {...field} placeholder="Sayfa açıklamasını girin" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              )}

              {/* Hero Section */}
              {watchedContent.hero && (
                <Card>
                  <CardHeader>
                    <CardTitle>Hero Bölümü</CardTitle>
                    <CardDescription>Sayfanın en üstündeki ana görsel ve metin</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      name="hero.title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ana Başlık</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Ana başlığı girin" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      name="hero.subtitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Alt Başlık</FormLabel>
                          <FormControl>
                            <Textarea {...field} placeholder="Alt başlığı girin" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        name="hero.ctaText"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Buton Metni</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Buton metnini girin" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        name="hero.ctaLink"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Buton Bağlantısı</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="/projeler" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Sections */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>İçerik Bölümleri</CardTitle>
                      <CardDescription>Sayfanın ana içerik bölümleri</CardDescription>
                    </div>
                    <Button onClick={addSection} size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Bölüm Ekle
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {watchedContent.sections?.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>Henüz bölüm eklenmemiş. İlk bölümünüzü eklemek için "Bölüm Ekle" butonuna tıklayın.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {watchedContent.sections?.map((section: any, index: number) => (
                        <Card key={section.id} className="border-l-4 border-l-netro-primary">
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline">Bölüm {index + 1}</Badge>
                                <CardTitle className="text-lg">{section.title || 'İsimsiz Bölüm'}</CardTitle>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => moveSection(index, 'up')}
                                  disabled={index === 0}
                                >
                                  ↑
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => moveSection(index, 'down')}
                                  disabled={index === (watchedContent.sections?.length || 0) - 1}
                                >
                                  ↓
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => removeSection(index)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <FormField
                              name={`sections.${index}.title`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Bölüm Başlığı</FormLabel>
                                  <FormControl>
                                    <Input {...field} placeholder="Bölüm başlığını girin" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              name={`sections.${index}.content`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>İçerik</FormLabel>
                                  <FormControl>
                                    <Textarea 
                                      {...field} 
                                      placeholder="Bölüm içeriğini girin" 
                                      className="min-h-[120px]"
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <div className="grid grid-cols-2 gap-4">
                              <FormField
                                name={`sections.${index}.image`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Görsel URL</FormLabel>
                                    <FormControl>
                                      <Input {...field} placeholder="Görsel URL'si" />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                name={`sections.${index}.imageAlt`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Görsel Açıklaması</FormLabel>
                                    <FormControl>
                                      <Input {...field} placeholder="Görsel açıklaması" />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </Form>
          </div>
        )}
      </div>
    </div>
  );
}