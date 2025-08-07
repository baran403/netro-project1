import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users, Send, GraduationCap, Briefcase, Heart } from "lucide-react";

export default function Careers() {
  const openPositions = [
    {
      id: 1,
      title: "İnşaat Mühendisi",
      department: "Mühendislik",
      location: "İstanbul",
      type: "Tam Zamanlı",
      experience: "3-5 yıl",
      description: "Büyük ölçekli inşaat projelerinin planlanması, yönetimi ve denetimi konularında deneyimli inşaat mühendisi arayışımızdayız.",
      requirements: [
        "İnşaat Mühendisliği mezunu",
        "En az 3 yıl saha deneyimi",
        "AutoCAD, MS Project bilgisi",
        "Takım çalışmasına yatkın"
      ]
    },
    {
      id: 2,
      title: "Proje Yöneticisi",
      department: "Proje Yönetimi",
      location: "Ankara",
      type: "Tam Zamanlı", 
      experience: "5+ yıl",
      description: "Konut ve ticari projelerin başından sonuna kadar yönetimi konusunda deneyimli proje yöneticisi arıyoruz.",
      requirements: [
        "Mühendislik veya İşletme mezunu",
        "PMP sertifikası tercih edilir",
        "5+ yıl proje yönetimi deneyimi",
        "İleri seviye İngilizce"
      ]
    },
    {
      id: 3,
      title: "Makine Operatörü",
      department: "Operasyon",
      location: "İzmir",
      type: "Tam Zamanlı",
      experience: "2+ yıl",
      description: "İnşaat sahalarında makine operasyonları ve bakım-onarım işlemleri için deneyimli operatör arayışımızdayız.",
      requirements: [
        "Makine operatörü sertifikası",
        "En az 2 yıl deneyim",
        "Güvenlik sertifikaları",
        "Vardiyalı çalışmaya uygun"
      ]
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Sağlık Sigortası",
      description: "Kapsamlı sağlık sigortası ve özel hastane anlaşmaları"
    },
    {
      icon: GraduationCap,
      title: "Eğitim Desteği",
      description: "Mesleki gelişim programları ve sertifika kursları desteği"
    },
    {
      icon: Users,
      title: "Takım Ruhu",
      description: "Güçlü takım kültürü ve sosyal aktiviteler"
    },
    {
      icon: Briefcase,
      title: "Kariyer Gelişimi",
      description: "Şirket içi terfi imkanları ve kariyer planlama"
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Kariyer</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Netro ailesine katılın ve geleceğin inşaat projelerinde yer alın
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Neden Netro?</h2>
            <p className="text-xl text-gray-600">Çalışanlarımız için sunduğumuz fırsatlar ve avantajlar</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="bg-netro-light p-4 rounded-full w-fit mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-netro-primary" />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center bg-netro-light rounded-2xl p-8">
            <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
              Gelecek Nesil İnşaat Teknolojileri
            </h3>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Netro'da çalışırken en son teknolojiler ve yenilikçi inşaat yöntemleriyle tanışacak, 
              sektörün geleceğini şekillendiren projelerde yer alacaksınız. Sürdürülebilir inşaat 
              uygulamaları ve akıllı yapı teknolojilerinde uzmanlaşma fırsatı bulacaksınız.
            </p>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Açık Pozisyonlar</h2>
            <p className="text-xl text-gray-600">Ekibimize katılmak için güncel iş ilanlarımızı inceleyin</p>
          </div>

          <div className="space-y-8">
            {openPositions.map((position) => (
              <Card key={position.id} className="p-8 shadow-lg">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-2">
                        {position.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="secondary" className="bg-netro-primary text-white">
                          {position.department}
                        </Badge>
                        <Badge variant="outline">{position.type}</Badge>
                      </div>
                    </div>
                    <div className="text-left lg:text-right">
                      <div className="flex items-center mb-2">
                        <MapPin className="w-4 h-4 mr-1 text-netro-primary" />
                        <span className="text-gray-600">{position.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-netro-primary" />
                        <span className="text-gray-600">Deneyim: {position.experience}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6">{position.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-netro-dark mb-3">Aranan Nitelikler:</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {position.requirements.map((req, index) => (
                        <li key={index} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 bg-netro-primary rounded-full mr-3"></div>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="bg-netro-primary hover:bg-netro-secondary">
                      <Send className="w-4 h-4 mr-2" />
                      Başvuru Yap
                    </Button>
                    <Button variant="outline" className="border-netro-primary text-netro-primary hover:bg-netro-primary hover:text-white">
                      Detayları Gör
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Başvuru Süreci</h2>
            <p className="text-xl text-gray-600">Netro ailesine katılma süreciniz adım adım</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <div className="bg-netro-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold">1</span>
                </div>
                <h3 className="text-lg font-semibold text-netro-dark mb-2">Başvuru</h3>
                <p className="text-gray-600">Online form veya e-posta ile başvurunuzu gönderin</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <div className="bg-netro-secondary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold">2</span>
                </div>
                <h3 className="text-lg font-semibold text-netro-dark mb-2">Değerlendirme</h3>
                <p className="text-gray-600">CV ve başvuru formunuz insan kaynakları tarafından değerlendirilir</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <div className="bg-netro-accent text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold">3</span>
                </div>
                <h3 className="text-lg font-semibold text-netro-dark mb-2">Görüşme</h3>
                <p className="text-gray-600">Uygun profillerde mülakat görüşmesi gerçekleştirilir</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold">4</span>
                </div>
                <h3 className="text-lg font-semibold text-netro-dark mb-2">Katılım</h3>
                <p className="text-gray-600">Uygun adaylar Netro ailesine davet edilir</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact for Careers */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-poppins font-bold mb-6">Spontan Başvuru</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Aradığınız pozisyon listede yok mu? Spontan başvurunuzu bize gönderin, 
            uygun fırsatlarda sizinle iletişime geçelim.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-netro-primary hover:bg-gray-100">
              <Send className="w-5 h-5 mr-2" />
              CV Gönder
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-netro-primary">
              İletişime Geç
            </Button>
          </div>
          <div className="mt-8 text-lg">
            <p>E-posta: kariyer@netrogroup.com</p>
            <p>Telefon: +90 212 555 0123</p>
          </div>
        </div>
      </section>
    </div>
  );
}
