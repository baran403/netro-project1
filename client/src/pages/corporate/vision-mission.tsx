import { Card, CardContent } from "@/components/ui/card";
import { Eye, Target, Heart } from "lucide-react";

export default function VisionMission() {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Vizyon ve Misyon</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Geleceği şekillendiren vizyonumuz ve topluma değer katan misyonumuz
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* Vision */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="bg-netro-primary text-white p-4 rounded-full mr-4">
                    <Eye className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-poppins font-bold text-netro-dark">Vizyonumuz</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Türkiye'nin ve bölgenin en güvenilir, yenilikçi ve sürdürülebilir inşaat grubu olarak, 
                  yaşam kalitesini artıran projeler ile geleceğin şehirlerini inşa etmek. Çevreye saygılı, 
                  teknoloji odaklı ve insan merkezli yaklaşımımızla, gelecek nesillere daha yaşanabilir 
                  bir dünya bırakmak.
                </p>
                <div className="mt-6 p-4 bg-netro-light rounded-lg">
                  <h3 className="font-semibold text-netro-dark mb-2">2030 Hedefleri:</h3>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Karbon nötr inşaat süreçleri</li>
                    <li>• 100% yenilenebilir enerji kullanımı</li>
                    <li>• Akıllı şehir projelerinde liderlik</li>
                    <li>• Bölgesel genişleme</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Mission */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="bg-netro-secondary text-white p-4 rounded-full mr-4">
                    <Target className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-poppins font-bold text-netro-dark">Misyonumuz</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  İnşaat sektöründe kalite, güvenlik ve çevre standartlarını en üst seviyede tutarak, 
                  müşterilerimizin hayallerini gerçeğe dönüştürmek. Yenilikçi teknolojiler ve uzman 
                  kadromuzla, her projede mükemmeliyeti hedefleyerek, toplumsal kalkınmaya katkıda 
                  bulunmak ve paydaşlarımıza sürdürülebilir değer yaratmak.
                </p>
                <div className="mt-6 p-4 bg-netro-light rounded-lg">
                  <h3 className="font-semibold text-netro-dark mb-2">Temel Sorumluluklarımız:</h3>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Müşteri memnuniyeti odaklı hizmet</li>
                    <li>• Çalışan güvenliği ve refahı</li>
                    <li>• Çevresel sorumluluk</li>
                    <li>• Toplumsal katkı</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Values */}
          <div>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-netro-accent text-white p-4 rounded-full mr-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-poppins font-bold text-netro-dark">Değerlerimiz</h2>
              </div>
              <p className="text-xl text-gray-600">Şirket kültürümüzü şekillendiren temel değerler</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0 text-center">
                  <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">G</span>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Güvenilirlik</h3>
                  <p className="text-gray-600">
                    Taahhütlerimizi zamanında ve kaliteli bir şekilde yerine getirerek müşterilerimizin güvenini kazanıyoruz.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0 text-center">
                  <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">İ</span>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">İnovasyon</h3>
                  <p className="text-gray-600">
                    Sürekli araştırma ve geliştirme ile sektörün en yeni teknolojilerini projelerimizde kullanıyoruz.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0 text-center">
                  <div className="bg-yellow-100 text-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">K</span>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Kalite</h3>
                  <p className="text-gray-600">
                    Uluslararası standartlarda kalite yönetim sistemleri ile her projede mükemmelliği hedefliyoruz.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0 text-center">
                  <div className="bg-red-100 text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">S</span>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Sürdürülebilirlik</h3>
                  <p className="text-gray-600">
                    Çevreye saygılı inşaat yöntemleri ile gelecek nesillere yaşanabilir bir dünya bırakıyoruz.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0 text-center">
                  <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">T</span>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Takım Ruhu</h3>
                  <p className="text-gray-600">
                    Güçlü takım çalışması ve işbirliği ile ortak hedeflere ulaşmak için birlikte hareket ediyoruz.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0 text-center">
                  <div className="bg-orange-100 text-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold">E</span>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">Etik</h3>
                  <p className="text-gray-600">
                    Dürüstlük, şeffaflık ve adil ticaret ilkeleri ile tüm paydaşlarımızla uzun vadeli ilişkiler kuruyoruz.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
