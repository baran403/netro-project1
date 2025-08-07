import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import type { Project } from "@shared/schema";

export default function ProjectsIndex() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects', selectedCategory !== 'all' ? `?category=${selectedCategory}` : ''],
    queryKey: selectedCategory === 'all' ? ['/api/projects'] : ['/api/projects', { category: selectedCategory }],
  });

  const categories = [
    { value: 'all', label: 'Tüm Projeler' },
    { value: 'ongoing', label: 'Devam Eden Projeler' },
    { value: 'completed', label: 'Biten Projeler' }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects?.filter(project => project.category === selectedCategory);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Projelerimiz</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Çeşitli sektörlerde gerçekleştirdiğimiz kaliteli inşaat projelerini keşfedin
          </p>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="bg-netro-light rounded-full p-2 shadow-lg">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all mx-1 ${
                    selectedCategory === category.value
                      ? 'bg-netro-primary text-white shadow-md'
                      : 'bg-transparent text-netro-dark hover:bg-netro-primary hover:text-white'
                  }`}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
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
          ) : filteredProjects && filteredProjects.length > 0 ? (
            <>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
                  {categories.find(cat => cat.value === selectedCategory)?.label}
                </h2>
                <p className="text-gray-600">
                  {filteredProjects.length} proje bulundu
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="max-w-md mx-auto">
                <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
                  Henüz Proje Yok
                </h3>
                <p className="text-gray-600 mb-6">
                  Bu kategoride henüz yayınlanmış bir proje bulunmuyor.
                </p>
                <Link href="/">
                  <Button className="bg-netro-primary hover:bg-netro-secondary">
                    Ana Sayfaya Dön
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
              Proje Kategorileri
            </h2>
            <p className="text-gray-600">
              Farklı kategorilerdeki projelerimizi keşfedin
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link href="/projeler/devam-eden-projeler" className="group">
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all group-hover:scale-105">
                <h3 className="text-2xl font-poppins font-bold mb-3">Devam Eden Projeler</h3>
                <p className="text-green-100 mb-4">
                  Şu anda inşaat halinde olan aktif projelerimizi görüntüleyin
                </p>
                <div className="flex items-center text-green-100 group-hover:text-white">
                  <span className="font-semibold">Projeler →</span>
                </div>
              </div>
            </Link>

            <Link href="/projeler/biten-projeler" className="group">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all group-hover:scale-105">
                <h3 className="text-2xl font-poppins font-bold mb-3">Biten Projeler</h3>
                <p className="text-blue-100 mb-4">
                  Başarıyla tamamlanmış proje portföyümüzü inceleyin
                </p>
                <div className="flex items-center text-blue-100 group-hover:text-white">
                  <span className="font-semibold">Projeler →</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
