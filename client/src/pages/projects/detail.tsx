import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ImageGallery } from "@/components/image-gallery";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  MapPin, 
  Calendar, 
  Building, 
  User, 
  Ruler, 
  ArrowLeft, 
  ArrowRight,
  Clock,
  CheckCircle,
  Phone,
  Mail
} from "lucide-react";
import type { Project } from "@shared/schema";

export default function ProjectDetail() {
  const { slug } = useParams();
  
  const { data: project, isLoading, error } = useQuery<Project>({
    queryKey: ['/api/projects', slug],
    enabled: !!slug,
  });

  const { data: allProjects } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Proje Bulunamadı</h1>
          <p className="text-gray-600 mb-6">Aradığınız proje mevcut değil veya kaldırılmış olabilir.</p>
          <Link href="/projeler">
            <Button className="bg-netro-primary hover:bg-netro-secondary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Projelere Dön
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="fade-in">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Skeleton className="h-6 w-32" />
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="w-full h-96 rounded-lg mb-6" />
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <Skeleton className="h-6 w-32 mb-4" />
                <div className="space-y-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex items-center">
                      <Skeleton className="h-5 w-5 mr-2" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return null;
  }

  const getCategoryLabel = (category: string) => {
    return category === 'ongoing' ? 'Devam Eden Proje' : 'Tamamlanan Proje';
  };

  const getCategoryColor = (category: string) => {
    return category === 'ongoing' ? 'bg-green-500' : 'bg-blue-500';
  };

  const getProjectTypeLabel = (type: string) => {
    switch (type) {
      case 'residential': return 'Konut';
      case 'industrial': return 'Endüstriyel';
      case 'commercial': return 'Ticari';
      default: return type;
    }
  };

  // Find next and previous projects
  const currentIndex = allProjects?.findIndex(p => p.slug === slug) || 0;
  const nextProject = allProjects && currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;
  const prevProject = allProjects && currentIndex > 0 ? allProjects[currentIndex - 1] : null;

  return (
    <div className="fade-in">
      {/* Breadcrumb */}
      <section className="py-6 bg-netro-light">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-netro-primary">Anasayfa</Link>
            <span className="text-gray-400">/</span>
            <Link href="/projeler" className="text-gray-500 hover:text-netro-primary">Projeler</Link>
            <span className="text-gray-400">/</span>
            <span className="text-netro-primary font-medium">{project.title}</span>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Project Details */}
            <div className="lg:col-span-2">
              {/* Project Images */}
              <div className="mb-8">
                <ImageGallery 
                  images={project.images || ['https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3']} 
                  title={project.title}
                />
              </div>

              {/* Project Title & Status */}
              <div className="mb-6">
                <div className="flex flex-wrap items-start gap-3 mb-4">
                  <h1 className="text-4xl font-poppins font-bold text-netro-dark">{project.title}</h1>
                  <Badge className={`${getCategoryColor(project.category)} hover:${getCategoryColor(project.category)}`}>
                    {getCategoryLabel(project.category)}
                  </Badge>
                </div>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="text-lg">{project.location}</span>
                </div>
              </div>

              {/* Project Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-poppins font-bold text-netro-dark mb-4">Proje Hakkında</h2>
                <p className="text-lg text-gray-700 leading-relaxed">{project.description}</p>
              </div>

              {/* Project Features */}
              <div className="mb-8">
                <h2 className="text-2xl font-poppins font-bold text-netro-dark mb-6">Proje Özellikleri</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-netro-light p-4 rounded-lg">
                    <h3 className="font-semibold text-netro-dark mb-2">Modern Tasarım</h3>
                    <p className="text-gray-600">Çağdaş mimari anlayışı ile tasarlanan yapı</p>
                  </div>
                  <div className="bg-netro-light p-4 rounded-lg">
                    <h3 className="font-semibold text-netro-dark mb-2">Çevre Dostu</h3>
                    <p className="text-gray-600">Sürdürülebilir malzemeler ve enerji verimliliği</p>
                  </div>
                  <div className="bg-netro-light p-4 rounded-lg">
                    <h3 className="font-semibold text-netro-dark mb-2">Kaliteli Malzeme</h3>
                    <p className="text-gray-600">Uluslararası standartlarda malzeme kullanımı</p>
                  </div>
                  <div className="bg-netro-light p-4 rounded-lg">
                    <h3 className="font-semibold text-netro-dark mb-2">Güvenlik</h3>
                    <p className="text-gray-600">En üst düzeyde güvenlik önlemleri</p>
                  </div>
                </div>
              </div>

              {/* Project Progress (if ongoing) */}
              {project.category === 'ongoing' && (
                <div className="mb-8">
                  <h2 className="text-2xl font-poppins font-bold text-netro-dark mb-6">Proje İlerlemesi</h2>
                  <Card className="p-6">
                    <CardContent className="p-0">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Genel İlerleme</span>
                          <span className="font-bold text-green-600">%65</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-green-600 h-3 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4 mt-6">
                          <div className="flex items-center">
                            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                            <span className="text-gray-700">Temel İnşaat</span>
                          </div>
                          <div className="flex items-center">
                            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                            <span className="text-gray-700">Kaba İnşaat</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-5 h-5 text-yellow-600 mr-2" />
                            <span className="text-gray-700">İnce İnşaat</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-5 h-5 text-gray-400 mr-2" />
                            <span className="text-gray-700">Son İşlemler</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Info Card */}
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-poppins font-bold text-netro-dark mb-6">Proje Bilgileri</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Building className="w-5 h-5 text-netro-primary mr-3" />
                      <div>
                        <div className="text-sm text-gray-500">Proje Tipi</div>
                        <div className="font-semibold">{getProjectTypeLabel(project.projectType)}</div>
                      </div>
                    </div>

                    {project.area && (
                      <div className="flex items-center">
                        <Ruler className="w-5 h-5 text-netro-primary mr-3" />
                        <div>
                          <div className="text-sm text-gray-500">Toplam Alan</div>
                          <div className="font-semibold">{project.area}</div>
                        </div>
                      </div>
                    )}

                    {project.client && (
                      <div className="flex items-center">
                        <User className="w-5 h-5 text-netro-primary mr-3" />
                        <div>
                          <div className="text-sm text-gray-500">Müşteri</div>
                          <div className="font-semibold">{project.client}</div>
                        </div>
                      </div>
                    )}

                    {project.completionDate && (
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-netro-primary mr-3" />
                        <div>
                          <div className="text-sm text-gray-500">
                            {project.category === 'completed' ? 'Tamamlanma Tarihi' : 'Hedeflenen Bitiş'}
                          </div>
                          <div className="font-semibold">{project.completionDate}</div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-netro-primary mr-3" />
                      <div>
                        <div className="text-sm text-gray-500">Konum</div>
                        <div className="font-semibold">{project.location}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-semibold text-netro-dark mb-3">Bu Proje Hakkında Bilgi Alın</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-gray-600">
                        <Phone className="w-4 h-4 mr-2" />
                        +90 212 555 0123
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Mail className="w-4 h-4 mr-2" />
                        info@netrogroup.com
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-netro-primary hover:bg-netro-secondary">
                      İletişime Geçin
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Similar Projects */}
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-poppins font-bold text-netro-dark mb-6">Benzer Projeler</h3>
                  <div className="space-y-4">
                    {allProjects?.filter(p => p.id !== project.id && p.projectType === project.projectType).slice(0, 3).map((similarProject) => (
                      <Link key={similarProject.id} href={`/proje/${similarProject.slug}`}>
                        <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-netro-light transition-colors cursor-pointer">
                          <img 
                            src={similarProject.images?.[0] || 'https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3'} 
                            alt={similarProject.title}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-netro-dark truncate">{similarProject.title}</div>
                            <div className="text-sm text-gray-500">{similarProject.location}</div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t">
            <div className="flex-1">
              {prevProject && (
                <Link href={`/proje/${prevProject.slug}`}>
                  <div className="flex items-center text-netro-primary hover:text-netro-secondary transition-colors cursor-pointer">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    <div>
                      <div className="text-sm text-gray-500">Önceki Proje</div>
                      <div className="font-semibold">{prevProject.title}</div>
                    </div>
                  </div>
                </Link>
              )}
            </div>
            
            <div className="flex-1 text-right">
              {nextProject && (
                <Link href={`/proje/${nextProject.slug}`}>
                  <div className="flex items-center justify-end text-netro-primary hover:text-netro-secondary transition-colors cursor-pointer">
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Sonraki Proje</div>
                      <div className="font-semibold">{nextProject.title}</div>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
