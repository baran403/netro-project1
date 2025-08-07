import { useQuery } from "@tanstack/react-query";
import { ProjectCard } from "@/components/project-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle, Award, Calendar } from "lucide-react";
import type { Project } from "@shared/schema";

export default function CompletedProjects() {
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects', { category: 'completed' }],
  });

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center mb-6">
            <CheckCircle className="w-12 h-12 mr-4" />
            <h1 className="text-5xl font-poppins font-bold">Tamamlanan Projeler</h1>
          </div>
          <p className="text-xl max-w-3xl mx-auto text-center">
            Başarıyla tamamladığımız projeler ve elde ettiğimiz deneyimler
          </p>
        </div>
      </section>

      {/* Achievement Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {projects?.length || 0}
              </div>
              <div className="text-gray-600">Tamamlanan Proje</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">₺125M+</div>
              <div className="text-gray-600">Toplam Değer</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">%98</div>
              <div className="text-gray-600">Zamanında Teslim</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Ödül ve Sertifika</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <Skeleton className="w-full h-48" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : projects && projects.length > 0 ? (
            <>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
                  Başarı Hikayelerimiz
                </h2>
                <p className="text-gray-600 flex items-center justify-center">
                  <Award className="w-5 h-5 mr-2 text-blue-600" />
                  {projects.length} proje başarıyla tamamlandı
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <div key={project.id} className="relative">
                    <div className="absolute -top-2 -right-2 z-10">
                      <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                        Tamamlandı
                      </div>
                    </div>
                    <ProjectCard project={project} />
                    {project.completionDate && (
                      <div className="absolute bottom-4 left-4 z-10">
                        <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs text-gray-600 flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {project.completionDate}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Project Types Summary */}
              <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
                    Proje Kategorileri
                  </h3>
                  <p className="text-gray-600">
                    Tamamlanan projelerimizin dağılımı
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {projects.filter(p => p.projectType === 'residential').length}
                    </div>
                    <div className="text-green-700 font-semibold mb-1">Konut Projesi</div>
                    <div className="text-sm text-gray-600">Villa ve konut kompleksleri</div>
                  </div>

                  <div className="text-center p-6 bg-orange-50 rounded-lg">
                    <div className="text-3xl font-bold text-orange-600 mb-2">
                      {projects.filter(p => p.projectType === 'industrial').length}
                    </div>
                    <div className="text-orange-700 font-semibold mb-1">Endüstriyel Proje</div>
                    <div className="text-sm text-gray-600">Fabrika ve üretim tesisleri</div>
                  </div>

                  <div className="text-center p-6 bg-purple-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {projects.filter(p => p.projectType === 'commercial').length}
                    </div>
                    <div className="text-purple-700 font-semibold mb-1">Ticari Proje</div>
                    <div className="text-sm text-gray-600">Ofis ve ticaret merkezleri</div>
                  </div>
                </div>
              </div>

              {/* Success Metrics */}
              <div className="mt-16 grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h3 className="text-xl font-poppins font-bold text-netro-dark mb-6">
                    Kalite ve Zaman Performansı
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Zamanında Teslim Oranı</span>
                      <span className="font-bold text-green-600">%98</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Müşteri Memnuniyeti</span>
                      <span className="font-bold text-blue-600">%96</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '96%' }}></div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Kalite Standartları</span>
                      <span className="font-bold text-purple-600">%100</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h3 className="text-xl font-poppins font-bold text-netro-dark mb-6">
                    Son Ödüllerimiz
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
                      <Award className="w-6 h-6 text-yellow-600 mr-3" />
                      <div>
                        <div className="font-semibold text-gray-800">En İyi Endüstriyel Proje</div>
                        <div className="text-sm text-gray-600">İnşaat Mükemmellik Ödülleri 2023</div>
                      </div>
                    </div>

                    <div className="flex items-center p-3 bg-green-50 rounded-lg">
                      <Award className="w-6 h-6 text-green-600 mr-3" />
                      <div>
                        <div className="font-semibold text-gray-800">Sürdürülebilir İnşaat Ödülü</div>
                        <div className="text-sm text-gray-600">Çevre Dostu Yapı Derneği 2023</div>
                      </div>
                    </div>

                    <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                      <Award className="w-6 h-6 text-blue-600 mr-3" />
                      <div>
                        <div className="font-semibold text-gray-800">Kalite Yönetimi Sertifikası</div>
                        <div className="text-sm text-gray-600">ISO 9001:2015 Yenileme</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
                Henüz Tamamlanmış Proje Bulunmuyor
              </h3>
              <p className="text-gray-600 mb-6">
                Projelerimiz tamamlandığında burada görüntülenecek.
              </p>
              <div className="space-x-4">
                <Link href="/projeler">
                  <Button className="bg-netro-primary hover:bg-netro-secondary">
                    Tüm Projeler
                  </Button>
                </Link>
                <Link href="/projeler/devam-eden-projeler">
                  <Button variant="outline" className="border-netro-primary text-netro-primary hover:bg-netro-primary hover:text-white">
                    Devam Eden Projeler
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
              Müşteri Yorumları
            </h2>
            <p className="text-gray-600">
              Projelerimizi tamamlayan müşterilerimizin deneyimleri
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-netro-light p-6 rounded-xl">
              <div className="mb-4">
                <div className="flex items-center mb-2">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    A.K
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold">Ahmet Kaya</div>
                    <div className="text-sm text-gray-600">Tekno Endüstriyel Merkezi</div>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Netro ekibi projemizi zamanında ve bütçe dahilinde tamamladı. 
                Profesyonel yaklaşımları ve kaliteli işçilikleri takdire şayan."
              </p>
            </div>

            <div className="bg-netro-light p-6 rounded-xl">
              <div className="mb-4">
                <div className="flex items-center mb-2">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                    M.Y
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold">Mehmet Yılmaz</div>
                    <div className="text-sm text-gray-600">Elite Tekstil Üretim Merkezi</div>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Endüstriyel tesisimizin inşaatında gösterdikleri özen ve 
                detay odaklı çalışmaları için teşekkür ederiz. Kesinlikle tavsiye ediyorum."
              </p>
            </div>

            <div className="bg-netro-light p-6 rounded-xl">
              <div className="mb-4">
                <div className="flex items-center mb-2">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    F.D
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold">Fatma Demir</div>
                    <div className="text-sm text-gray-600">Ege Su Ürünleri İşleme Merkezi</div>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Sürdürülebilir inşaat anlayışları ve çevreye duyarlı yaklaşımları 
                bizim değerlerimizle örtüştü. Mükemmel bir iş çıkardılar."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-poppins font-bold mb-6">Siz de Başarı Hikayemizin Parçası Olun</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Kaliteli ve zamanında teslim ile projenizi hayata geçirmek için bizimle iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/iletisim">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Teklif Alın
              </Button>
            </Link>
            <Link href="/referanslar">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
                Referanslarımız
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
