import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Building2,
  MessageSquare,
  Navigation
} from "lucide-react";
import type { InsertContact } from "@shared/schema";

const contactSchema = z.object({
  name: z.string().min(2, "Adınız en az 2 karakter olmalıdır"),
  email: z.string().email("Geçerli bir e-posta adresi giriniz"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Konu seçimi zorunludur"),
  message: z.string().min(10, "Mesajınız en az 10 karakter olmalıdır"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      return await apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({
        title: "Mesajınız Gönderildi",
        description: "En kısa sürede sizinle iletişime geçeceğiz.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/contacts'] });
    },
    onError: (error: any) => {
      toast({
        title: "Hata",
        description: error.message || "Mesaj gönderilirken bir hata oluştu.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adres",
      content: "Maslak Mahallesi, Büyükdere Caddesi No: 123\nSarıyer, İstanbul, Türkiye 34398",
      color: "bg-netro-primary"
    },
    {
      icon: Phone,
      title: "Telefon",
      content: "+90 212 555 0123",
      color: "bg-netro-secondary"
    },
    {
      icon: Mail,
      title: "E-posta",
      content: "info@netrogroup.com",
      color: "bg-netro-accent"
    },
    {
      icon: Clock,
      title: "Çalışma Saatleri",
      content: "Pazartesi - Cuma: 08:00 - 18:00\nCumartesi: 09:00 - 13:00",
      color: "bg-green-500"
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <MessageSquare className="w-12 h-12 mr-4" />
              <h1 className="text-5xl font-poppins font-bold">İletişim</h1>
            </div>
            <p className="text-xl leading-relaxed">
              Projenizi hayata geçirmek için bizimle iletişime geçin. 
              Uzman ekibimiz size en uygun çözümü sunmak için burada.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-netro-primary mb-2">24/7</div>
              <div className="text-gray-600">Destek Hattı</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-netro-primary mb-2">2 Saat</div>
              <div className="text-gray-600">Ortalama Yanıt Süresi</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-netro-primary mb-2">%98</div>
              <div className="text-gray-600">Müşteri Memnuniyeti</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-netro-primary mb-2">1000+</div>
              <div className="text-gray-600">Mutlu Müşteri</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-8">
                  İletişim Bilgileri
                </h2>
                
                <div className="space-y-6 mb-12">
                  {contactInfo.map((info, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className={`${info.color} text-white p-3 rounded-lg mr-4 flex-shrink-0`}>
                            <info.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-netro-dark mb-2">{info.title}</h3>
                            <p className="text-gray-600 whitespace-pre-line">{info.content}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-6">
                    Sosyal Medya
                  </h3>
                  <div className="flex space-x-4">
                    <a 
                      href="#" 
                      className="bg-blue-600 hover:bg-blue-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a 
                      href="#" 
                      className="bg-sky-500 hover:bg-sky-600 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a 
                      href="#" 
                      className="bg-pink-600 hover:bg-pink-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a 
                      href="#" 
                      className="bg-red-600 hover:bg-red-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Youtube className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center mb-8">
                    <div className="bg-netro-primary text-white p-3 rounded-lg mr-4">
                      <Send className="w-6 h-6" />
                    </div>
                    <h2 className="text-3xl font-poppins font-bold text-netro-dark">
                      Mesaj Gönderin
                    </h2>
                  </div>

                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Ad Soyad *</Label>
                        <Input
                          id="name"
                          {...form.register("name")}
                          placeholder="Adınızı ve soyadınızı giriniz"
                          className="h-12"
                        />
                        {form.formState.errors.name && (
                          <p className="text-sm text-red-600">{form.formState.errors.name.message}</p>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">E-posta *</Label>
                        <Input
                          id="email"
                          type="email"
                          {...form.register("email")}
                          placeholder="ornek@email.com"
                          className="h-12"
                        />
                        {form.formState.errors.email && (
                          <p className="text-sm text-red-600">{form.formState.errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefon</Label>
                        <Input
                          id="phone"
                          type="tel"
                          {...form.register("phone")}
                          placeholder="+90 5xx xxx xx xx"
                          className="h-12"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="subject">Konu *</Label>
                        <Select onValueChange={(value) => form.setValue("subject", value)}>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Konu seçiniz" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="genel">Genel Bilgi</SelectItem>
                            <SelectItem value="proje">Proje Danışmanlığı</SelectItem>
                            <SelectItem value="teklif">Teklif İsteği</SelectItem>
                            <SelectItem value="kariyer">Kariyer Fırsatları</SelectItem>
                            <SelectItem value="ortaklik">Ortaklık</SelectItem>
                            <SelectItem value="sikayet">Şikayet</SelectItem>
                          </SelectContent>
                        </Select>
                        {form.formState.errors.subject && (
                          <p className="text-sm text-red-600">{form.formState.errors.subject.message}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Mesajınız *</Label>
                      <Textarea
                        id="message"
                        {...form.register("message")}
                        placeholder="Proje ihtiyaçlarınız veya sorularınız hakkında detaylı bilgi veriniz..."
                        rows={6}
                        className="resize-none"
                      />
                      {form.formState.errors.message && (
                        <p className="text-sm text-red-600">{form.formState.errors.message.message}</p>
                      )}
                    </div>

                    <div className="bg-netro-light p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Not:</strong> Kişisel verileriniz, KVKK kapsamında güvenli bir şekilde işlenmektedir.
                        Sizinle iletişim kurabilmemiz için gerekli olan bu bilgiler, sadece bu amaçla kullanılacaktır.
                      </p>
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full h-12 bg-netro-primary hover:bg-netro-secondary text-lg font-semibold"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Gönderiliyor...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Mesaj Gönder
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
              Ofis Lokasyonumuz
            </h2>
            <p className="text-gray-600">
              Maslak iş merkezinde konumlanan modern ofisimizde sizleri ağırlamaktan mutluluk duyarız
            </p>
          </div>

          <Card className="overflow-hidden shadow-lg">
            <div className="bg-gray-200 h-96 flex items-center justify-center relative">
              <div className="text-center">
                <Navigation className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Harita Yükleniyor</p>
                <p className="text-sm text-gray-500 mt-2">
                  Maslak Mahallesi, Büyükdere Caddesi No: 123<br />
                  Sarıyer, İstanbul, Türkiye
                </p>
              </div>
              
              {/* Map overlay with location marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-netro-primary text-white p-3 rounded-full shadow-lg animate-pulse">
                  <Building2 className="w-6 h-6" />
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-netro-light">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">Netro İnşaat Grubu Merkez Ofis</h3>
                  <p className="text-gray-600">Maslak Mahallesi, Büyükdere Caddesi No: 123, Sarıyer/İstanbul</p>
                </div>
                <Button className="mt-4 md:mt-0 bg-netro-primary hover:bg-netro-secondary">
                  Yol Tarifi Al
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-gray-600">
              Müşterilerimizin en çok merak ettiği konular
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-netro-dark mb-3">
                  Proje süreci nasıl işliyor?
                </h3>
                <p className="text-gray-600">
                  İlk görüşmeden başlayarak keşif, tasarım, ruhsat, inşaat ve teslim aşamalarını 
                  profesyonel ekibimizle yönetiyoruz.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-netro-dark mb-3">
                  Teklif almak ücretsiz mi?
                </h3>
                <p className="text-gray-600">
                  Evet, proje değerlendirmesi ve ön teklif hizmeti tamamen ücretsizdir. 
                  Sadece kabul etmeniz durumunda sözleşme imzalanır.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-netro-dark mb-3">
                  Ne kadar sürede yanıt alırım?
                </h3>
                <p className="text-gray-600">
                  Başvurularınızı genellikle 2 saat içinde yanıtlıyoruz. 
                  Acil durumlar için telefon hattımızı kullanabilirsiniz.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-netro-dark mb-3">
                  Hangi illerde hizmet veriyorsunuz?
                </h3>
                <p className="text-gray-600">
                  Türkiye'nin tüm illerinde hizmet vermekteyiz. 
                  Proje büyüklüğüne göre teknik ekibimizi bölgeye gönderiyoruz.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-poppins font-bold mb-6">
            Projeniz İçin Hemen İletişime Geçin
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            20 yıllık deneyimimiz ve uzman ekibimizle hayalinizdeki projeyi birlikte gerçekleştirelim.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-netro-primary hover:bg-gray-100">
              <Phone className="w-5 h-5 mr-2" />
              Hemen Ara: +90 212 555 0123
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-netro-primary">
              <Mail className="w-5 h-5 mr-2" />
              E-posta Gönder
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
