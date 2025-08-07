import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Settings,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Save,
  RefreshCw,
  Image as ImageIcon,
  ExternalLink,
  Star,
  Award,
  Building2,
  MessageSquare,
  FileText
} from "lucide-react";
import type { ReferencesConfig, ReferenceCard, InsertReferencesConfig, InsertReferenceCard } from "@shared/schema";

// Form schemas
const configSchema = z.object({
  pageTitle: z.string().min(1, "Sayfa başlığı gereklidir"),
  pageIntro: z.string().min(1, "Sayfa açıklaması gereklidir"),
  layoutType: z.enum(["grid", "slider"]),
  sliderAutoplay: z.boolean(),
  sliderSpeed: z.string().regex(/^\d+$/, "Geçerli bir sayı giriniz"),
  ctaButtonText: z.string().min(1, "Buton metni gereklidir"),
  ctaButtonUrl: z.string().min(1, "Buton URL'si gereklidir"),
  ctaButtonStyle: z.enum(["primary", "secondary", "outline"]),
  isActive: z.boolean()
});

const cardSchema = z.object({
  title: z.string().min(1, "Başlık gereklidir"),
  description: z.string().min(1, "Açıklama gereklidir"),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  linkUrl: z.string().optional(),
  category: z.enum(["testimonial", "client", "certificate", "achievement"]),
  isActive: z.boolean(),
  sortOrder: z.string().regex(/^\d+$/, "Geçerli bir sayı giriniz"),
  metadata: z.object({
    company: z.string().optional(),
    position: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
    value: z.string().optional(),
    icon: z.string().optional(),
    color: z.string().optional()
  }).optional()
});

type ConfigForm = z.infer<typeof configSchema>;
type CardForm = z.infer<typeof cardSchema>;

export default function ReferencesAdmin() {
  const [selectedCard, setSelectedCard] = useState<ReferenceCard | null>(null);
  const [isCardDialogOpen, setIsCardDialogOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch configuration
  const { data: config, isLoading: configLoading } = useQuery<ReferencesConfig>({
    queryKey: ['/api/admin/references/config']
  });

  // Fetch reference cards
  const { data: cards = [], isLoading: cardsLoading } = useQuery<ReferenceCard[]>({
    queryKey: ['/api/admin/references/cards']
  });

  // Configuration form
  const configForm = useForm<ConfigForm>({
    resolver: zodResolver(configSchema),
    defaultValues: {
      pageTitle: "",
      pageIntro: "",
      layoutType: "grid",
      sliderAutoplay: false,
      sliderSpeed: "3000",
      ctaButtonText: "",
      ctaButtonUrl: "",
      ctaButtonStyle: "primary",
      isActive: true
    }
  });

  // Card form
  const cardForm = useForm<CardForm>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      title: "",
      description: "",
      image: "",
      imageAlt: "",
      linkUrl: "",
      category: "achievement",
      isActive: true,
      sortOrder: "0",
      metadata: {}
    }
  });

  // Load config data into form
  useEffect(() => {
    if (config) {
      configForm.reset({
        pageTitle: config.pageTitle,
        pageIntro: config.pageIntro,
        layoutType: config.layoutType as "grid" | "slider",
        sliderAutoplay: config.sliderAutoplay || false,
        sliderSpeed: config.sliderSpeed || "3000",
        ctaButtonText: config.ctaButtonText,
        ctaButtonUrl: config.ctaButtonUrl,
        ctaButtonStyle: (config.ctaButtonStyle as "primary" | "secondary" | "outline") || "primary",
        isActive: config.isActive || true
      });
    }
  }, [config, configForm]);

  // Update configuration mutation
  const updateConfigMutation = useMutation({
    mutationFn: async (data: ConfigForm) => {
      return await apiRequest('PUT', '/api/admin/references/config', data);
    },
    onSuccess: () => {
      toast({
        title: "Yapılandırma Güncellendi",
        description: "Referanslar sayfa yapılandırması başarıyla güncellendi.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/references/config'] });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Yapılandırma güncellenirken bir hata oluştu.",
        variant: "destructive",
      });
    }
  });

  // Create/Update card mutation
  const saveCardMutation = useMutation({
    mutationFn: async (data: CardForm) => {
      const cardData: InsertReferenceCard = {
        ...data,
        image: data.image || null,
        imageAlt: data.imageAlt || null,
        linkUrl: data.linkUrl || null,
        metadata: data.metadata || null
      };

      if (selectedCard) {
        return await apiRequest('PUT', `/api/admin/references/cards/${selectedCard.id}`, cardData);
      } else {
        return await apiRequest('POST', '/api/admin/references/cards', cardData);
      }
    },
    onSuccess: () => {
      toast({
        title: selectedCard ? "Kart Güncellendi" : "Kart Eklendi",
        description: selectedCard ? "Referans kartı başarıyla güncellendi." : "Yeni referans kartı eklendi.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/references/cards'] });
      setIsCardDialogOpen(false);
      setSelectedCard(null);
      cardForm.reset();
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Kart kaydedilirken bir hata oluştu.",
        variant: "destructive",
      });
    }
  });

  // Delete card mutation
  const deleteCardMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest('DELETE', `/api/admin/references/cards/${id}`);
    },
    onSuccess: () => {
      toast({
        title: "Kart Silindi",
        description: "Referans kartı başarıyla silindi.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/references/cards'] });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Kart silinirken bir hata oluştu.",
        variant: "destructive",
      });
    }
  });

  const openCardDialog = (card?: ReferenceCard) => {
    if (card) {
      setSelectedCard(card);
      cardForm.reset({
        title: card.title,
        description: card.description,
        image: card.image || "",
        imageAlt: card.imageAlt || "",
        linkUrl: card.linkUrl || "",
        category: card.category as "testimonial" | "client" | "certificate" | "achievement",
        isActive: card.isActive || false,
        sortOrder: card.sortOrder || "0",
        metadata: card.metadata || {}
      });
    } else {
      setSelectedCard(null);
      cardForm.reset({
        title: "",
        description: "",
        image: "",
        imageAlt: "",
        linkUrl: "",
        category: "achievement",
        isActive: true,
        sortOrder: (cards.length + 1).toString(),
        metadata: {}
      });
    }
    setIsCardDialogOpen(true);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'testimonial': return MessageSquare;
      case 'client': return Building2;
      case 'certificate': return FileText;
      case 'achievement': return Award;
      default: return Award;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'testimonial': return 'Müşteri Görüşü';
      case 'client': return 'Müşteri/İş Ortağı';
      case 'certificate': return 'Sertifika';
      case 'achievement': return 'Başarı';
      default: return category;
    }
  };

  if (configLoading || cardsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex items-center space-x-2">
          <RefreshCw className="w-6 h-6 animate-spin" />
          <span>Yükleniyor...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-netro-dark">Referanslar Yönetimi</h1>
          <p className="text-gray-600 mt-2">Referanslar sayfasının içeriğini ve görünümünü yönetin</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center space-x-2"
          >
            {previewMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{previewMode ? 'Düzenleme' : 'Önizleme'}</span>
          </Button>
        </div>
      </div>

      {previewMode ? (
        <PreviewSection config={config} cards={cards} />
      ) : (
        <Tabs defaultValue="config" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="config" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Sayfa Yapılandırması</span>
            </TabsTrigger>
            <TabsTrigger value="cards" className="flex items-center space-x-2">
              <Star className="w-4 h-4" />
              <span>Referans Kartları</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="config">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Sayfa Yapılandırması</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={configForm.handleSubmit((data) => updateConfigMutation.mutate(data))} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="pageTitle">Sayfa Başlığı *</Label>
                      <Input
                        id="pageTitle"
                        {...configForm.register("pageTitle")}
                        placeholder="Referanslarımız"
                      />
                      {configForm.formState.errors.pageTitle && (
                        <p className="text-sm text-red-600">{configForm.formState.errors.pageTitle.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="layoutType">Düzen Tipi</Label>
                      <Select onValueChange={(value) => configForm.setValue("layoutType", value as "grid" | "slider")}>
                        <SelectTrigger>
                          <SelectValue placeholder="Düzen seçiniz" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="grid">Izgara Düzeni</SelectItem>
                          <SelectItem value="slider">Kaydırıcı Düzeni</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pageIntro">Sayfa Açıklaması *</Label>
                    <Textarea
                      id="pageIntro"
                      {...configForm.register("pageIntro")}
                      placeholder="Referanslar sayfası için açıklama metni"
                      rows={3}
                    />
                    {configForm.formState.errors.pageIntro && (
                      <p className="text-sm text-red-600">{configForm.formState.errors.pageIntro.message}</p>
                    )}
                  </div>

                  {configForm.watch("layoutType") === "slider" && (
                    <div className="grid md:grid-cols-2 gap-6 p-4 border rounded-lg bg-gray-50">
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="sliderAutoplay"
                          checked={configForm.watch("sliderAutoplay")}
                          onCheckedChange={(checked) => configForm.setValue("sliderAutoplay", checked)}
                        />
                        <Label htmlFor="sliderAutoplay">Otomatik Kaydırma</Label>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="sliderSpeed">Kaydırma Hızı (ms)</Label>
                        <Input
                          id="sliderSpeed"
                          {...configForm.register("sliderSpeed")}
                          placeholder="3000"
                          type="number"
                        />
                      </div>
                    </div>
                  )}

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Çağrı Butonu Ayarları</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="ctaButtonText">Buton Metni *</Label>
                        <Input
                          id="ctaButtonText"
                          {...configForm.register("ctaButtonText")}
                          placeholder="Teklif İsteyin"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="ctaButtonUrl">Buton URL'si *</Label>
                        <Input
                          id="ctaButtonUrl"
                          {...configForm.register("ctaButtonUrl")}
                          placeholder="/iletisim"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="ctaButtonStyle">Buton Stili</Label>
                        <Select onValueChange={(value) => configForm.setValue("ctaButtonStyle", value as "primary" | "secondary" | "outline")}>
                          <SelectTrigger>
                            <SelectValue placeholder="Stil seçiniz" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="primary">Ana Renk</SelectItem>
                            <SelectItem value="secondary">İkincil Renk</SelectItem>
                            <SelectItem value="outline">Çerçeveli</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="isActive"
                      checked={configForm.watch("isActive")}
                      onCheckedChange={(checked) => configForm.setValue("isActive", checked)}
                    />
                    <Label htmlFor="isActive">Sayfa Aktif</Label>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={updateConfigMutation.isPending}
                    className="w-full md:w-auto"
                  >
                    {updateConfigMutation.isPending ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Kaydediliyor...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Yapılandırmayı Kaydet
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cards">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Referans Kartları</h2>
                <Button onClick={() => openCardDialog()} className="flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Yeni Kart Ekle</span>
                </Button>
              </div>

              <div className="grid gap-4">
                {cards.map((card) => {
                  const CategoryIcon = getCategoryIcon(card.category);
                  return (
                    <Card key={card.id} className={`${!card.isActive ? 'opacity-50' : ''}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="bg-netro-primary text-white p-2 rounded">
                              <CategoryIcon className="w-4 h-4" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{card.title}</h3>
                              <p className="text-sm text-gray-600">{getCategoryLabel(card.category)}</p>
                              <p className="text-sm text-gray-500 mt-1">{card.description.substring(0, 100)}...</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {!card.isActive && <EyeOff className="w-4 h-4 text-gray-400" />}
                            <Button variant="outline" size="sm" onClick={() => openCardDialog(card)}>
                              <Edit className="w-3 h-3" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Kartı Sil</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Bu referans kartını silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>İptal</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => deleteCardMutation.mutate(card.id)}>
                                    Sil
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      )}

      {/* Card Edit Dialog */}
      <Dialog open={isCardDialogOpen} onOpenChange={setIsCardDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedCard ? 'Kartı Düzenle' : 'Yeni Kart Ekle'}
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={cardForm.handleSubmit((data) => saveCardMutation.mutate(data))} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="card-title">Başlık *</Label>
                <Input
                  id="card-title"
                  {...cardForm.register("title")}
                  placeholder="Kart başlığı"
                />
                {cardForm.formState.errors.title && (
                  <p className="text-sm text-red-600">{cardForm.formState.errors.title.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="card-category">Kategori *</Label>
                <Select onValueChange={(value) => cardForm.setValue("category", value as "testimonial" | "client" | "certificate" | "achievement")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Kategori seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="achievement">Başarı</SelectItem>
                    <SelectItem value="testimonial">Müşteri Görüşü</SelectItem>
                    <SelectItem value="client">Müşteri/İş Ortağı</SelectItem>
                    <SelectItem value="certificate">Sertifika</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="card-description">Açıklama *</Label>
              <Textarea
                id="card-description"
                {...cardForm.register("description")}
                placeholder="Kart açıklaması"
                rows={3}
              />
              {cardForm.formState.errors.description && (
                <p className="text-sm text-red-600">{cardForm.formState.errors.description.message}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="card-image">Resim URL'si</Label>
                <Input
                  id="card-image"
                  {...cardForm.register("image")}
                  placeholder="https://..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="card-imageAlt">Resim Alt Metni</Label>
                <Input
                  id="card-imageAlt"
                  {...cardForm.register("imageAlt")}
                  placeholder="Resim açıklaması"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="card-linkUrl">Bağlantı URL'si</Label>
                <Input
                  id="card-linkUrl"
                  {...cardForm.register("linkUrl")}
                  placeholder="https://... (opsiyonel)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="card-sortOrder">Sıralama</Label>
                <Input
                  id="card-sortOrder"
                  {...cardForm.register("sortOrder")}
                  placeholder="0"
                  type="number"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="card-isActive"
                checked={cardForm.watch("isActive")}
                onCheckedChange={(checked) => cardForm.setValue("isActive", checked)}
              />
              <Label htmlFor="card-isActive">Aktif</Label>
            </div>

            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => setIsCardDialogOpen(false)}>
                İptal
              </Button>
              <Button type="submit" disabled={saveCardMutation.isPending}>
                {saveCardMutation.isPending ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Kaydediliyor...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Kaydet
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Preview Component
function PreviewSection({ config, cards }: { config?: ReferencesConfig; cards: ReferenceCard[] }) {
  if (!config) return <div>Yapılandırma yükleniyor...</div>;

  const achievementCards = cards.filter(card => card.category === 'achievement' && card.isActive);
  const testimonialCards = cards.filter(card => card.category === 'testimonial' && card.isActive);
  const clientCards = cards.filter(card => card.category === 'client' && card.isActive);
  const certificateCards = cards.filter(card => card.category === 'certificate' && card.isActive);

  return (
    <div className="space-y-12">
      <Card className="p-6 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">{config.pageTitle}</h1>
          <p className="text-xl">{config.pageIntro}</p>
        </div>
      </Card>

      {achievementCards.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Başarı Rakamlarımız</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievementCards.map((card) => (
                <div key={card.id} className="text-center p-4 border rounded-lg">
                  <Award className="w-8 h-8 mx-auto mb-2 text-netro-primary" />
                  <h3 className="font-bold text-lg">{card.title}</h3>
                  <p className="text-gray-600 text-sm">{card.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {testimonialCards.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Müşteri Görüşleri</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {testimonialCards.map((card) => (
                <div key={card.id} className="p-4 border rounded-lg">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-netro-primary text-white rounded-full flex items-center justify-center font-bold mr-3">
                      {card.title.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold">{card.title}</div>
                      <div className="text-sm text-gray-600">{card.metadata?.position}</div>
                      <div className="text-sm font-medium text-netro-primary">{card.metadata?.company}</div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm italic">"{card.description}"</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {clientCards.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>İş Ortaklarımız</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {clientCards.map((card) => (
                <div key={card.id} className="p-4 border rounded-lg text-center">
                  <Building2 className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-medium text-sm">{card.title}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {certificateCards.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Kalite Sertifikalarımız</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {certificateCards.map((card) => (
                <div key={card.id} className="text-center p-6 border rounded-lg">
                  <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-sm">{card.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="p-8 bg-gradient-to-r from-netro-primary to-netro-secondary text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Siz de Referanslarımız Arasına Katılın</h2>
        <p className="mb-6">Kaliteli hizmet anlayışımız ve güvenilirliğimizle projenizi hayata geçirmek için bizimle iletişime geçin.</p>
        <Button 
          className={`
            ${config.ctaButtonStyle === 'primary' ? 'bg-white text-netro-primary hover:bg-gray-100' : ''}
            ${config.ctaButtonStyle === 'secondary' ? 'bg-netro-secondary text-white' : ''}
            ${config.ctaButtonStyle === 'outline' ? 'border-white text-white hover:bg-white hover:text-netro-primary' : ''}
          `}
          variant={config.ctaButtonStyle === 'outline' ? 'outline' : 'default'}
        >
          {config.ctaButtonText}
        </Button>
      </Card>
    </div>
  );
}