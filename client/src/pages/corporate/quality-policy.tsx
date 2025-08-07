import { Card, CardContent } from "@/components/ui/card";
import { Shield, CheckCircle, Award, Settings } from "lucide-react";

export default function QualityPolicy() {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Kalite Politikası</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Müşteri memnuniyeti ve sürekli iyileştirme odaklı kalite yönetim anlayışımız
          </p>
        </div>
      </section>

      {/* Quality Policy Statement */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Card className="p-8 mb-16 shadow-lg">
            <CardContent className="p-0">
              <div className="flex items-center mb-6">
                <div className="bg-netro-primary text-white p-4 rounded-full mr-4">
                  <Shield className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-poppins font-bold text-netro-dark">Kalite Politikamız</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Netro İnşaat Grubu olarak, müşterilerimizin ihtiyaç ve beklentilerini karşılayan, 
                yasal ve düzenleyici şartlara uygun, güvenli, kaliteli ve çevreye duyarlı projeler 
                gerçekleştirmeyi taahhüt ediyoruz. Kalite yönetim sistemimizi sürekli iyileştirerek, 
                sektörde örnek teşkil eden standartları yakalama ve sürdürme hedefindeyiz.
              </p>
            </CardContent>
          </Card>

          {/* Quality Principles */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-8">Kalite İlkelerimiz</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-netro-secondary text-white p-2 rounded-full mr-4 mt-1">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-netro-dark mb-2">Müşteri Odaklılık</h3>
                    <p className="text-gray-600">
                      Müşterilerimizin ihtiyaç ve beklentilerini anlayarak, onları aşan çözümler üretiyoruz.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-netro-secondary text-white p-2 rounded-full mr-4 mt-1">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-netro-dark mb-2">Sürekli İyileştirme</h3>
                    <p className="text-gray-600">
                      Süreçlerimizi düzenli olarak gözden geçirerek, performansımızı sürekli artırıyoruz.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-netro-secondary text-white p-2 rounded-full mr-4 mt-1">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-netro-dark mb-2">Katılımcı Yönetim</h3>
                    <p className="text-gray-600">
                      Tüm çalışanlarımızın kalite sürecine aktif katılımını sağlayarak ortak sorumluluk bilinci oluşturuyoruz.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-netro-secondary text-white p-2 rounded-full mr-4 mt-1">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-netro-dark mb-2">Kanıt Tabanlı Karar Alma</h3>
                    <p className="text-gray-600">
                      Kararlarımızı objektif veriler ve analizler üzerine kurarak, doğru stratejiler geliştiriyoruz.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Kalite Kontrol" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>

          {/* Certifications & Standards */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-netro-accent text-white p-4 rounded-full mr-4">
                  <Award className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-poppins font-bold text-netro-dark">Sertifikalarımız ve Standartlarımız</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold">ISO</span>
                  </div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">ISO 9001:2015</h3>
                  <p className="text-gray-600">Kalite Yönetim Sistemi sertifikası</p>
                </CardContent>
              </Card>

              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold">ISO</span>
                  </div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">ISO 14001:2015</h3>
                  <p className="text-gray-600">Çevre Yönetim Sistemi sertifikası</p>
                </CardContent>
              </Card>

              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="bg-red-100 text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold">ISO</span>
                  </div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">ISO 45001:2018</h3>
                  <p className="text-gray-600">İş Sağlığı ve Güvenliği Yönetim Sistemi</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Quality Management Process */}
          <div>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-netro-primary text-white p-4 rounded-full mr-4">
                  <Settings className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-poppins font-bold text-netro-dark">Kalite Yönetim Sürecimiz</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="bg-netro-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-lg font-bold">1</span>
                  </div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">Planlama</h3>
                  <p className="text-gray-600">Kalite hedeflerinin belirlenmesi ve stratejik planlamanın yapılması</p>
                </CardContent>
              </Card>

              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="bg-netro-secondary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-lg font-bold">2</span>
                  </div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">Uygulama</h3>
                  <p className="text-gray-600">Kalite standartlarına uygun süreçlerin hayata geçirilmesi</p>
                </CardContent>
              </Card>

              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="bg-netro-accent text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-lg font-bold">3</span>
                  </div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">Kontrol</h3>
                  <p className="text-gray-600">Düzenli denetimler ve performans ölçümlerinin gerçekleştirilmesi</p>
                </CardContent>
              </Card>

              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-lg font-bold">4</span>
                  </div>
                  <h3 className="text-lg font-semibold text-netro-dark mb-2">İyileştirme</h3>
                  <p className="text-gray-600">Geri bildirimlerin değerlendirilmesi ve sürekli iyileştirme faaliyetleri</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
