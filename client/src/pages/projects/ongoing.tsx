import { useQuery } from "@tanstack/react-query";
import { ProjectCard } from "@/components/project-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Clock, TrendingUp } from "lucide-react";
import type { Project } from "@shared/schema";

export default function OngoingProjects() {
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects', { category: 'ongoing' }],
  });

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center mb-6">
            <Clock className="w-12 h-12 mr-4" />
            <h1 className="text-5xl font-poppins font-bold">Devam Eden Projeler</h1>
          </div>
          <p className="text-xl max-w-3xl mx-auto text-center">
            Şu anda inşaat halinde olan projelerimizi takip edin ve ilerlemeyi görün
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {projects?.length || 0}
              </div>
              <div className="text-gray-600">Aktif Proje</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">₺2.5M+</div>
              <div className="text-gray-600">Toplam Değer</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">850+</div>
              <div className="text-gray-600">İstihdam</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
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
                  Aktif İnşaat Projelerimiz
                </h2>
                <p className="text-gray-600 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  {projects.length} proje devam ediyor
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <div key={project.id} className="relative">
                    <div className="absolute -top-2 -right-2 z-10">
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                        Aktif
                      </div>
                    </div>
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>

              {/* Progress Info */}
              <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
                    Proje İlerleme Durumu
                  </h3>
                  <p className="text-gray-600">
                    Devam eden projelerimizin genel durumu hakkında bilgi
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">25%</div>
                    <div className="text-green-700 font-semibold mb-1">Planlama</div>
                    <div className="text-sm text-gray-600">Tasarım ve ruhsat aşaması</div>
                  </div>

                  <div className="text-center p-6 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-2">40%</div>
                    <div className="text-blue-700 font-semibold mb-1">Temel İnşaat</div>
                    <div className="text-sm text-gray-600">Temel ve iskelet yapımı</div>
                  </div>

                  <div className="text-center p-6 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600 mb-2">25%</div>
                    <div className="text-orange-700 font-semibold mb-1">Kaba İnşaat</div>
                    <div className="text-sm text-gray-600">Duvar ve tavan işleri</div>
                  </div>

                  <div className="text-center p-6 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-2">10%</div>
                    <div className="text-purple-700 font-semibold mb-1">Son İşlemler</div>
                    <div className="text-sm text-gray-600">İç dekorasyon ve teslim</div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <Clock className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
                Şu An Aktif Proje Bulunmuyor
              </h3>
              <p className="text-gray-600 mb-6">
                Yakında başlayacak yeni projelerimizden haberdar olmak için bizi takip edin.
              </p>
              <div className="space-x-4">
                <Link href="/projeler">
                  <Button className="bg-netro-primary hover:bg-netro-secondary">
                    Tüm Projeler
                  </Button>
                </Link>
                <Link href="/projeler/biten-projeler">
                  <Button variant="outline" className="border-netro-primary text-netro-primary hover:bg-netro-primary hover:text-white">
                    Tamamlanan Projeler
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-poppins font-bold mb-6">Yeni Projeniz İçin Görüşelim</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Siz de inşaat projenizi hayata geçirmek istiyorsanız, 
            uzman ekibimizle iletişime geçin ve ücretsiz keşif hizmeti alın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/iletisim">
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                İletişime Geçin
              </Button>
            </Link>
            <Link href="/faaliyet-alanlari">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-green-600">
                Hizmetlerimizi İnceleyin
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
