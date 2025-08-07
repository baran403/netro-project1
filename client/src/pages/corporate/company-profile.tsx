import { Card, CardContent } from "@/components/ui/card";
import { Building2, Users, Calendar, Trophy } from "lucide-react";

export default function CompanyProfile() {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Şirket Profili</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Netro İnşaat Grubu, Türkiye'nin öncü inşaat ve mühendislik şirketlerinden biridir
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-6">Şirket Hakkında</h2>
              <p className="text-lg text-gray-700 mb-6">
                2003 yılında kurulan Netro İnşaat Grubu, yirmi yılı aşkın deneyimi ile Türkiye'nin 
                inşaat sektöründe öncü şirketlerinden biri haline gelmiştir. Kuruluşundan bu yana 
                kalite, güven ve müşteri memnuniyeti ilkelerini benimseyen şirketimiz, konut, 
                endüstriyel ve ticari projelerde başarılı işlere imza atmaktadır.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Modern teknolojiler ve çevre dostu inşaat yöntemleri kullanarak, sürdürülebilir 
                ve yaşanabilir mekanlar oluşturmayı hedefliyoruz. Uzman ekibimiz ve deneyimli 
                kadromuzla, her projede mükemmeliyeti yakalamak için çalışıyoruz.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Netro İnşaat Ofis" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="bg-netro-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-netro-dark mb-2">20+</h3>
                <p className="text-gray-600">Yıllık Deneyim</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="bg-netro-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-netro-dark mb-2">150+</h3>
                <p className="text-gray-600">Tamamlanan Proje</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="bg-netro-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-netro-dark mb-2">250+</h3>
                <p className="text-gray-600">Uzman Çalışan</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-netro-dark mb-2">25+</h3>
                <p className="text-gray-600">Sektör Ödülü</p>
              </CardContent>
            </Card>
          </div>

          {/* History */}
          <div>
            <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-8 text-center">Tarihçemiz</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-poppins font-semibold text-netro-primary mb-2">2003</h3>
                  <h4 className="text-lg font-semibold text-netro-dark mb-2">Kuruluş</h4>
                  <p className="text-gray-600">
                    Netro İnşaat Grubu İstanbul'da kuruldu ve ilk konut projelerine başladı.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-poppins font-semibold text-netro-primary mb-2">2008</h3>
                  <h4 className="text-lg font-semibold text-netro-dark mb-2">Endüstriyel Projeler</h4>
                  <p className="text-gray-600">
                    Endüstriyel inşaat alanına giriş yaparak fabrika ve üretim tesisleri inşa etmeye başladı.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-poppins font-semibold text-netro-primary mb-2">2015</h3>
                  <h4 className="text-lg font-semibold text-netro-dark mb-2">Sürdürülebilirlik</h4>
                  <p className="text-gray-600">
                    Çevre dostu inşaat teknolojilerine odaklanarak sürdürülebilir projeler geliştirmeye başladı.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-poppins font-semibold text-netro-primary mb-2">2018</h3>
                  <h4 className="text-lg font-semibold text-netro-dark mb-2">Teknolojik Dönüşüm</h4>
                  <p className="text-gray-600">
                    Modern inşaat teknolojileri ve akıllı bina sistemlerini projelerine entegre etti.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-poppins font-semibold text-netro-primary mb-2">2020</h3>
                  <h4 className="text-lg font-semibold text-netro-dark mb-2">Dijitalleşme</h4>
                  <p className="text-gray-600">
                    Yapay zeka ve IoT teknolojilerini kullanarak akıllı şantiye yönetim sistemleri geliştirdi.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-poppins font-semibold text-netro-primary mb-2">2023</h3>
                  <h4 className="text-lg font-semibold text-netro-dark mb-2">Gelecek Vizyonu</h4>
                  <p className="text-gray-600">
                    Karbon nötr inşaat hedefi ile yenilenebilir enerji kaynaklarını kullanan projeler geliştiriyor.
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
