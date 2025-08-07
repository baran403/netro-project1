import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/hero-section";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  HardHat, 
  Truck, 
  Compass, 
  Mountain, 
  Lightbulb, 
  Leaf, 
  Award, 
  Users,
  ArrowRight,
  Calendar
} from "lucide-react";
import type { Project, News } from "@shared/schema";

export default function Home() {
  const { data: featuredProjects, isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects/featured'],
  });

  const { data: news, isLoading: newsLoading } = useQuery<News[]>({
    queryKey: ['/api/news'],
  });

  const latestNews = news?.slice(0, 3) || [];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Projects Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold mb-4">Öne Çıkan Projeler</h2>
            <p className="text-xl opacity-90">En prestijli gelişmelerimizin vitrine</p>
          </div>

          {projectsLoading ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 animate-pulse">
                  <div className="w-full h-48 bg-white/20 rounded-lg mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-6 bg-white/20 rounded w-3/4"></div>
                    <div className="h-4 bg-white/20 rounded w-full"></div>
                    <div className="h-4 bg-white/20 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {featuredProjects?.map((project) => (
                <div key={project.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <img 
                    src={project.images?.[0] || 'https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3'} 
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-2xl font-poppins font-semibold mb-2">{project.title}</h3>
                  <p className="text-white/90 mb-4">{project.description}</p>
                  <div className="flex justify-between items-center">
                    <Badge className={project.category === 'ongoing' ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-500 hover:bg-blue-600'}>
                      {project.category === 'ongoing' ? 'Devam Eden' : 'Biten'}
                    </Badge>
                    <Link href={`/proje/${project.slug}`} className="text-netro-accent hover:underline font-semibold">
                      Detayları Gör
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Faaliyet Alanlarımız</h2>
            <p className="text-xl text-gray-600">Kapsamlı inşaat ve mühendislik hizmetleri</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group cursor-pointer">
              <div className="service-icon bg-netro-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-netro-secondary transition-all duration-300">
                <HardHat className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-4">İnşaat ve Taahhüt Hizmetleri</h3>
              <p className="text-gray-600 mb-4">Planlamadan teslima kadar eksiksiz inşaat çözümleri, kalite ve zamanında tamamlama garantisi.</p>
              <Link href="/faaliyet-alanlari#insaat" className="text-netro-primary hover:text-netro-secondary font-semibold">
                Daha Fazla →
              </Link>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="service-icon bg-netro-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-netro-secondary transition-all duration-300">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-4">Hafriyat Hizmetleri</h3>
              <p className="text-gray-600 mb-4">Modern ekipman ve deneyimli ekiplerle profesyonel hafriyat ve zemin işleri hizmetleri.</p>
              <Link href="/faaliyet-alanlari#hafriyat" className="text-netro-primary hover:text-netro-secondary font-semibold">
                Daha Fazla →
              </Link>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="service-icon bg-netro-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-netro-secondary transition-all duration-300">
                <Compass className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-4">Mimarlık Hizmetleri</h3>
              <p className="text-gray-600 mb-4">Estetik ve işlevselliği birleştiren yenilikçi mimari tasarım ve planlama hizmetleri.</p>
              <Link href="/faaliyet-alanlari#mimarlik" className="text-netro-primary hover:text-netro-secondary font-semibold">
                Daha Fazla →
              </Link>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="service-icon bg-netro-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-netro-secondary transition-all duration-300">
                <Mountain className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-4">Madencilik Hizmetleri</h3>
              <p className="text-gray-600 mb-4">Çevresel sorumluluk ile sürdürülebilir madencilik operasyonları ve mineral çıkarımı.</p>
              <Link href="/faaliyet-alanlari#madencilik" className="text-netro-primary hover:text-netro-secondary font-semibold">
                Daha Fazla →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="py-20 bg-gradient-to-br from-netro-light to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-6">
                <span className="text-netro-primary">NETRO</span> İnşaat Grubu
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                İnşa ettiğimiz yapılarda, inovatif teknolojileri kullanarak çevreye duyarlı alanlar oluşturuyoruz. 
                Yaşadığımız topluma fayda sağlayan, ülke ekonomisine katma değer katan projelere imza atıyoruz.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <div className="bg-netro-primary text-white p-3 rounded-lg mr-4">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-netro-dark mb-2">İnovasyon</h4>
                    <p className="text-gray-600">Üretimlerimizi ar-ge ve yüksek inovasyon ile yapıyor, size güvenilir bir gelecek bırakmak için çalışıyoruz.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-netro-secondary text-white p-3 rounded-lg mr-4">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-netro-dark mb-2">Sürdürülebilirlik</h4>
                    <p className="text-gray-600">Çevresel sorumluluk ve sürdürülebilir inşaat uygulamaları tüm projelerimize rehberlik eder.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-netro-accent text-white p-3 rounded-lg mr-4">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-netro-dark mb-2">Kalite</h4>
                    <p className="text-gray-600">İnşaat ve hizmet sunumunun her aşamasında taviz verilmeyen kalite standartları.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-500 text-white p-3 rounded-lg mr-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-netro-dark mb-2">Takım Çalışması</h4>
                    <p className="text-gray-600">Müşteriler, ortaklar ve toplumlarla karşılıklı başarı için işbirlikçi yaklaşım.</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/kurumsal/sirket-profili">
                  <Button className="bg-netro-primary hover:bg-netro-secondary">
                    Şirket Profili
                  </Button>
                </Link>
                <Link href="/kurumsal/vizyon-ve-misyon">
                  <Button variant="outline" className="border-netro-primary text-netro-primary hover:bg-netro-primary hover:text-white">
                    Vizyon ve Misyon
                  </Button>
                </Link>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Netro İnşaat Ekibi" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-netro-dark mb-4">Son Haberler</h2>
            <p className="text-xl text-gray-600">En son gelişmeler ve başarılarımızdan haberdar olun</p>
          </div>

          {newsLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden animate-pulse">
                  <div className="w-full h-48 bg-gray-200"></div>
                  <CardContent className="p-6">
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {latestNews.map((newsItem) => (
                <Card key={newsItem.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src={newsItem.image || 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3'} 
                    alt={newsItem.title}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(newsItem.publishedAt!).toLocaleDateString('tr-TR')}
                    </div>
                    <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-3">{newsItem.title}</h3>
                    <p className="text-gray-600 mb-4">{newsItem.excerpt}</p>
                    <Link href={`/haber/${newsItem.slug}`} className="text-netro-primary hover:text-netro-secondary font-semibold flex items-center">
                      Devamını Oku <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/haberler">
              <Button className="bg-netro-primary hover:bg-netro-secondary">
                Tüm Haberleri Gör
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
