import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Calendar, ArrowRight, Clock, TrendingUp } from "lucide-react";
import type { News } from "@shared/schema";

export default function NewsIndex() {
  const { data: news, isLoading } = useQuery<News[]>({
    queryKey: ['/api/news'],
  });

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const featuredNews = news?.[0];
  const otherNews = news?.slice(1) || [];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-netro-primary to-netro-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold mb-6">Haberler</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Netro İnşaat Grubu'nun en son gelişmeleri ve sektördeki başarıları
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-netro-primary mb-2">
                {news?.length || 0}
              </div>
              <div className="text-gray-600">Haber</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-netro-primary mb-2">2023</div>
              <div className="text-gray-600">Aktif Yıl</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-netro-primary mb-2">25+</div>
              <div className="text-gray-600">Basın Yansıması</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News & News List */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <Skeleton className="w-full h-80" />
                  <div className="p-8 space-y-4">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <Skeleton className="w-full h-48" />
                    <div className="p-6 space-y-3">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : news && news.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Featured News */}
              {featuredNews && (
                <div className="lg:col-span-2">
                  <Card className="shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                    <div className="relative">
                      <img 
                        src={featuredNews.image || 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3'} 
                        alt={featuredNews.title}
                        className="w-full h-80 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-netro-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Öne Çıkan Haber
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-8">
                      <div className="flex items-center text-gray-500 mb-4">
                        <Calendar className="w-4 h-4 mr-2" />
                        <time>{formatDate(featuredNews.publishedAt!)}</time>
                      </div>
                      <h2 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
                        {featuredNews.title}
                      </h2>
                      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                        {featuredNews.excerpt}
                      </p>
                      <Link href={`/haber/${featuredNews.slug}`}>
                        <div className="flex items-center text-netro-primary hover:text-netro-secondary font-semibold group cursor-pointer">
                          <span>Haberi Oku</span>
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Other News */}
              <div className="space-y-6">
                <div className="flex items-center mb-6">
                  <TrendingUp className="w-6 h-6 text-netro-primary mr-2" />
                  <h3 className="text-xl font-poppins font-bold text-netro-dark">Diğer Haberler</h3>
                </div>

                {otherNews.map((newsItem) => (
                  <Card key={newsItem.id} className="shadow-lg hover:shadow-xl transition-shadow">
                    <Link href={`/haber/${newsItem.slug}`}>
                      <div className="cursor-pointer">
                        <img 
                          src={newsItem.image || 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3'} 
                          alt={newsItem.title}
                          className="w-full h-48 object-cover"
                        />
                        <CardContent className="p-6">
                          <div className="flex items-center text-gray-500 mb-3">
                            <Clock className="w-4 h-4 mr-2" />
                            <time className="text-sm">{formatDate(newsItem.publishedAt!)}</time>
                          </div>
                          <h3 className="text-lg font-poppins font-semibold text-netro-dark mb-2 line-clamp-2">
                            {newsItem.title}
                          </h3>
                          <p className="text-gray-600 text-sm line-clamp-2">
                            {newsItem.excerpt}
                          </p>
                        </CardContent>
                      </div>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="max-w-md mx-auto">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                <h3 className="text-2xl font-poppins font-bold text-netro-dark mb-4">
                  Henüz Haber Yok
                </h3>
                <p className="text-gray-600 mb-6">
                  Yakında yayınlanacak haberlerimiz için bizi takip edin.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
              Haberlerden Haberdar Olun
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              En son haberlerimizi ve güncellemeleri e-posta adresinize göndereceğiz
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="E-posta adresiniz"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-netro-primary focus:border-transparent"
              />
              <button className="bg-netro-primary hover:bg-netro-secondary text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Abone Ol
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Dilediğiniz zaman abonelikten çıkabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-20 bg-netro-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-4">
              İlgili Sayfalar
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Link href="/projeler" className="group">
              <Card className="p-6 text-center hover:shadow-lg transition-all group-hover:scale-105">
                <CardContent className="p-0">
                  <div className="bg-netro-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-2">Projelerimiz</h3>
                  <p className="text-gray-600">Devam eden ve tamamlanan projelerimizi inceleyin</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/kurumsal/sirket-profili" className="group">
              <Card className="p-6 text-center hover:shadow-lg transition-all group-hover:scale-105">
                <CardContent className="p-0">
                  <div className="bg-netro-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-2">Kurumsal</h3>
                  <p className="text-gray-600">Şirket profilimiz ve kurumsal bilgilerimiz</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/iletisim" className="group">
              <Card className="p-6 text-center hover:shadow-lg transition-all group-hover:scale-105">
                <CardContent className="p-0">
                  <div className="bg-netro-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-2">İletişim</h3>
                  <p className="text-gray-600">Bizimle iletişime geçin ve projelerinizi konuşalım</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
