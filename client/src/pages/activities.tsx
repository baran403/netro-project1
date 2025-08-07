import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HardHat, Truck, Compass, Mountain, ArrowRight, CheckCircle } from "lucide-react";

export default function Activities() {
  const services = [
    {
      id: "insaat",
      icon: HardHat,
      title: "İnşaat ve Taahhüt Hizmetleri",
      description: "Konut, ticari ve endüstriyel yapıların planlanmasından teslimi kadarki tüm süreçleri kapsayan eksiksiz inşaat çözümleri sunuyoruz.",
      image: "https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      features: [
        "Konut projeleri",
        "Ticari binalar", 
        "Endüstriyel tesisler",
        "Altyapı projeleri",
        "Tadilat ve renovasyon",
        "Proje yönetimi"
      ],
      details: "20 yıllık deneyimimizle, her ölçekte inşaat projesini zamanında ve bütçe içinde tamamlıyoruz. Modern teknolojiler ve kaliteli malzemeler kullanarak, müşterilerimizin beklentilerini aşan yapılar inşa ediyoruz."
    },
    {
      id: "hafriyat",
      icon: Truck,
      title: "Hafriyat Hizmetleri", 
      description: "Modern makine parkuru ve deneyimli operatör kadromuzla, her türlü hafriyat ve zemin hazırlama işlemlerini güvenle gerçekleştiriyoruz.",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      features: [
        "Temel kazısı",
        "Zemin düzenleme",
        "Yol açma çalışmaları",
        "Drenaj sistemleri",
        "Peyzaj düzenlemesi",
        "Moloz taşıma"
      ],
      details: "Son model iş makineleri ve GPS destekli sistemlerle hassas kazı ve hafriyat işlemleri yapıyoruz. Çevresel etkileri minimize ederek, güvenlik standartlarına tam uyum sağlıyoruz."
    },
    {
      id: "mimarlik",
      icon: Compass,
      title: "Mimarlık Hizmetleri",
      description: "Estetik ve fonksiyonelliği birleştiren yenilikçi tasarımlarla, yaşam kalitesini artıran mekanlar oluşturuyoruz.",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      features: [
        "Mimari tasarım",
        "İç mimarlık",
        "Peyzaj mimarlığı",
        "3D görselleştirme",
        "Ruhsat işlemleri",
        "Teknik çizimler"
      ],
      details: "Uzman mimar kadromuz, çağdaş tasarım anlayışı ile geleneksel değerleri harmanlayarak özgün projeler geliştirir. Sürdürülebilir mimari ilkelerini benimseyen yaklaşımımızla çevreye duyarlı tasarımlar üretiyoruz."
    },
    {
      id: "madencilik",
      icon: Mountain,
      title: "Madencilik Hizmetleri",
      description: "Çevresel sorumluluk bilinciyle, modern teknolojiler kullanarak sürdürülebilir madencilik operasyonları gerçekleştiriyoruz.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      features: [
        "Taş ocağı işletmesi",
        "Agrega üretimi",
        "Kum-çakıl çıkarımı",
        "Jeolojik araştırma",
        "Çevre rehabilitasyonu",
        "Kalite kontrol"
      ],
      details: "Lisanslı sahalarımızda, çevresel etki değerlendirmeleri yaparak sorumlu madencilik faaliyetleri yürütüyoruz. İnşaat sektörüne yüksek kalitede hammadde temin ederken, doğal kaynakları koruma prensibiyle hareket ediyoruz."
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Faaliyet Alanları</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Kapsamlı inşaat ve mühendislik hizmetlerimizle projelerinizi hayata geçiriyoruz
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Hizmet Alanlarımız</h2>
            <p className="text-xl text-gray-600">
              Türkiye'nin her yerinde, kaliteli ve güvenilir hizmet anlayışımızla yanınızdayız
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={service.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-2">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                  <CardContent className="p-6 flex flex-col justify-center">
                    <div className="bg-netro-light p-3 rounded-full w-fit mb-4">
                      <service.icon className="w-8 h-8 text-netro-primary" />
                    </div>
                    <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Button variant="outline" className="w-fit border-netro-primary text-netro-primary hover:bg-netro-primary hover:text-white">
                      Detayları Gör <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className={`mb-20 ${index === services.length - 1 ? 'mb-0' : ''}`}>
              <Card className="overflow-hidden shadow-lg">
                <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-80 object-cover"
                    />
                  </div>
                  <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="bg-netro-primary text-white p-4 rounded-full w-fit mb-6">
                      <service.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
                      {service.title}
                    </h3>
                    <p className="text-lg text-gray-700 mb-6">{service.details}</p>
                    
                    <div className="mb-8">
                      <h4 className="text-xl font-semibold text-netro-dark mb-4">Hizmet Kapsamımız:</h4>
                      <div className="grid md:grid-cols-2 gap-2">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center">
                            <CheckCircle className="w-5 h-5 text-netro-primary mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="bg-netro-primary hover:bg-netro-secondary w-fit">
                      Teklif Alın
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Neden Netro'yu Tercih Etmelisiniz?</h2>
            <p className="text-xl text-gray-600">Sektördeki tecrübemiz ve kalite anlayışımızla fark yaratıyoruz</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-netro-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold">20+</span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Yıllık Deneyim</h3>
                <p className="text-gray-600">
                  İnşaat sektöründe yirmi yılı aşkın deneyimimizle, her türlü projeyi başarıyla tamamlıyoruz.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-netro-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold">150+</span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Tamamlanan Proje</h3>
                <p className="text-gray-600">
                  Konut, ticari ve endüstriyel alanda 150'den fazla projeyi başarıyla hayata geçirdik.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-netro-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold">%99</span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Müşteri Memnuniyeti</h3>
                <p className="text-gray-600">
                  Müşterilerimizin %99'u işbirliğimizden memnun kaldığını ve bizi tavsiye ettiğini belirtiyor.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-poppins font-bold mb-6">Projenizi Hayata Geçirelim</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Hangi alanda olursa olsun, projeniz için uzman ekibimizle birlikte en uygun çözümü bulalım.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-netro-primary hover:bg-gray-100">
              Teklif Alın
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-netro-primary">
              İletişime Geçin
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
