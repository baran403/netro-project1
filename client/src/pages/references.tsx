import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Factory, ShoppingBag, Home, Award, CheckCircle } from "lucide-react";

export default function References() {
  const referenceCategories = [
    {
      title: "Endüstriyel Projeler",
      icon: Factory,
      color: "bg-blue-500",
      clients: [
        "Tekno Sanayi A.Ş.",
        "Elite Tekstil A.Ş.",
        "Altın Hasat Gıda A.Ş.",
        "Ege Su Ürünleri A.Ş.",
        "Crystal Kağıt A.Ş.",
        "Demir Çelik Endüstri A.Ş."
      ]
    },
    {
      title: "Ticari Projeler",
      icon: ShoppingBag,
      color: "bg-green-500",
      clients: [
        "Metro Lojistik A.Ş.",
        "Anadolu Ticaret Merkezi",
        "İstanbul Plaza",
        "Büyük Depo Zinciri",
        "Modern AVM Grubu",
        "Centrum Ticaret A.Ş."
      ]
    },
    {
      title: "Konut Projeleri",
      icon: Home,
      color: "bg-purple-500",
      clients: [
        "Özel Yatırımcılar",
        "Lüks Konut Projeleri",
        "Villa Kompleksleri",
        "Prestij Yapı A.Ş.",
        "Elit Konut Grubu",
        "Premium Residence"
      ]
    },
    {
      title: "Kamu Projeleri",
      icon: Building2,
      color: "bg-orange-500",
      clients: [
        "Ankara Büyükşehir Belediyesi",
        "İstanbul Büyükşehir Belediyesi",
        "Çevre ve Şehircilik Bakanlığı",
        "Milli Eğitim Bakanlığı",
        "Sağlık Bakanlığı",
        "Karayolları Genel Müdürlüğü"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Mehmet Kaya",
      position: "Genel Müdür",
      company: "Tekno Sanayi A.Ş.",
      content: "Netro İnşaat Grubu ile çalışmak büyük bir memnuniyet verdi. Fabrikamızı zamanında ve kaliteli bir şekilde tamamladılar. Profesyonel yaklaşımları ve çözüm odaklı çalışmaları takdire şayan.",
      rating: 5
    },
    {
      name: "Ayşe Demir",
      position: "İnsan Kaynakları Müdürü",
      company: "Elite Tekstil A.Ş.",
      content: "20 yıllık tecrübemizde çalıştığımız en güvenilir inşaat firması. Projemizin her aşamasında titiz çalıştılar ve beklentilerimizi aştılar. Kesinlikle tavsiye ederim.",
      rating: 5
    },
    {
      name: "Okan Yılmaz",
      position: "Operasyon Müdürü", 
      company: "Metro Lojistik A.Ş.",
      content: "Lojistik merkezimizin inşaatında gösterdikleri özen ve kalite anlayışı mükemmeldi. Süre ve bütçe planlaması konusunda da çok başarılıydılar.",
      rating: 5
    }
  ];

  const achievements = [
    {
      title: "150+ Tamamlanan Proje",
      description: "20 yılda başarıyla teslim edilen projeler"
    },
    {
      title: "%98 Müşteri Memnuniyeti",
      description: "Müşterilerimizin memnuniyet oranı"
    },
    {
      title: "25+ Sektör Ödülü",
      description: "Kalite ve mükemmellik ödülleri"
    },
    {
      title: "%100 Zamanında Teslim",
      description: "Belirlenen sürede proje tamamlama oranı"
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Referanslarımız</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Türkiye'nin önde gelen kuruluşları bizimle çalışmayı tercih ediyor
          </p>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Başarı Rakamlarımız</h2>
            <p className="text-xl text-gray-600">Güvenilirliğimizi rakamlarla kanıtlıyoruz</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="bg-netro-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-netro-dark mb-2">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Categories */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Müşteri Kategorilerimiz</h2>
            <p className="text-xl text-gray-600">Çeşitli sektörlerden güvenilir referanslarımız</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {referenceCategories.map((category, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`${category.color} text-white p-4 rounded-full mr-4`}>
                      <category.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-poppins font-bold text-netro-dark">{category.title}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {category.clients.map((client, clientIndex) => (
                      <div key={clientIndex} className="flex items-center p-3 bg-white rounded-lg border">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                        <span className="font-medium text-gray-800">{client}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Müşteri Görüşleri</h2>
            <p className="text-xl text-gray-600">Bizimle çalışan müşterilerimizin deneyimleri</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-netro-primary text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-netro-dark">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.position}</div>
                      <div className="text-sm font-medium text-netro-primary">{testimonial.company}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  
                  <p className="text-gray-700 italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">İş Ortaklarımız</h2>
            <p className="text-xl text-gray-600">Güvenilir iş ortaklarımız ile birlikte çalışıyoruz</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              "Tekno Sanayi A.Ş.",
              "Elite Tekstil A.Ş.",
              "Metro Lojistik A.Ş.",
              "Altın Hasat Gıda",
              "Crystal Kağıt A.Ş.",
              "Ege Su Ürünleri",
              "Ankara Büyükşehir",
              "İstanbul Belediyesi",
              "Demir Çelik Endüstri",
              "Modern AVM Grubu",
              "Prestij Yapı A.Ş.",
              "Centrum Ticaret"
            ].map((partner, index) => (
              <Card key={index} className="h-20 flex items-center justify-center p-4 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="text-center">
                    <div className="font-semibold text-gray-700 text-sm">{partner}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Certificates */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Kalite Sertifikalarımız</h2>
            <p className="text-xl text-gray-600">Uluslararası standartlarda hizmet kalitemizi belgeleyen sertifikalar</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold">ISO</span>
                </div>
                <h3 className="text-lg font-semibold text-netro-dark mb-2">ISO 9001:2015</h3>
                <p className="text-gray-600">Kalite Yönetim Sistemi</p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold">ISO</span>
                </div>
                <h3 className="text-lg font-semibold text-netro-dark mb-2">ISO 14001:2015</h3>
                <p className="text-gray-600">Çevre Yönetim Sistemi</p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-red-100 text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold">ISO</span>
                </div>
                <h3 className="text-lg font-semibold text-netro-dark mb-2">ISO 45001:2018</h3>
                <p className="text-gray-600">İş Sağlığı ve Güvenliği</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-poppins font-bold mb-6">Siz de Referanslarımız Arasına Katılın</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Kaliteli hizmet anlayışımız ve güvenilirliğimizle projenizi hayata geçirmek için bizimle iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-netro-primary hover:bg-gray-100">
              Teklif İsteyin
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
