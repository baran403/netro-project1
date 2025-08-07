import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Share2, 
  Eye,
  User
} from "lucide-react";
import type { News } from "@shared/schema";

export default function NewsDetail() {
  const { slug } = useParams();
  
  const { data: newsItem, isLoading, error } = useQuery<News>({
    queryKey: ['/api/news', slug],
    enabled: !!slug,
  });

  const { data: allNews } = useQuery<News[]>({
    queryKey: ['/api/news'],
  });

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    });
  };

  const formatTime = (date: string | Date) => {
    return new Date(date).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Haber Bulunamadı</h1>
          <p className="text-gray-600 mb-6">Aradığınız haber mevcut değil veya kaldırılmış olabilir.</p>
          <Link href="/haberler">
            <Button className="bg-netro-primary hover:bg-netro-secondary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Haberlere Dön
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="fade-in">
        {/* Breadcrumb Skeleton */}
        <section className="py-6 bg-netro-light">
          <div className="container mx-auto px-4">
            <Skeleton className="h-4 w-64" />
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-4 w-48 mb-8" />
            <Skeleton className="w-full h-96 rounded-lg mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!newsItem) {
    return null;
  }

  // Find related news
  const relatedNews = allNews?.filter(n => n.id !== newsItem.id).slice(0, 3) || [];

  return (
    <div className="fade-in">
      {/* Breadcrumb */}
      <section className="py-6 bg-netro-light">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-netro-primary">Anasayfa</Link>
            <span className="text-gray-400">/</span>
            <Link href="/haberler" className="text-gray-500 hover:text-netro-primary">Haberler</Link>
            <span className="text-gray-400">/</span>
            <span className="text-netro-primary font-medium line-clamp-1">{newsItem.title}</span>
          </nav>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Article Header */}
            <header className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-poppins font-bold text-netro-dark mb-6 leading-tight">
                {newsItem.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-netro-primary" />
                  <time>{formatDate(newsItem.publishedAt!)}</time>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-netro-primary" />
                  <span>{formatTime(newsItem.publishedAt!)}</span>
                </div>
                <div className="flex items-center">
                  <User className="w-5 h-5 mr-2 text-netro-primary" />
                  <span>Netro İnşaat Grubu</span>
                </div>
              </div>

              {/* Excerpt */}
              <div className="bg-netro-light p-6 rounded-lg mb-8">
                <p className="text-xl text-gray-700 leading-relaxed font-medium">
                  {newsItem.excerpt}
                </p>
              </div>
            </header>

            {/* Featured Image */}
            {newsItem.image && (
              <figure className="mb-8">
                <img 
                  src={newsItem.image} 
                  alt={newsItem.title}
                  className="w-full h-96 object-cover rounded-xl shadow-lg"
                />
              </figure>
            )}

            {/* Article Body */}
            <div className="prose prose-lg max-w-none">
              <div className="text-lg text-gray-700 leading-relaxed space-y-6">
                {newsItem.content.split('\n').map((paragraph, index) => (
                  paragraph.trim() && (
                    <p key={index} className="mb-4">
                      {paragraph.trim()}
                    </p>
                  )
                ))}
              </div>
            </div>

            {/* Social Sharing */}
            <div className="mt-12 pt-8 border-t">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600 font-medium">Bu haberi paylaşın:</span>
                  <Button variant="outline" size="sm" className="border-netro-primary text-netro-primary hover:bg-netro-primary hover:text-white">
                    <Share2 className="w-4 h-4 mr-2" />
                    Paylaş
                  </Button>
                </div>
                <div className="flex items-center text-gray-500">
                  <Eye className="w-4 h-4 mr-2" />
                  <span className="text-sm">Bu haber okundu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related News */}
      {relatedNews.length > 0 && (
        <section className="py-20 bg-netro-light">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-poppins font-bold text-netro-dark mb-12 text-center">
                İlgili Haberler
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {relatedNews.map((news) => (
                  <Card key={news.id} className="shadow-lg hover:shadow-xl transition-shadow">
                    <Link href={`/haber/${news.slug}`}>
                      <div className="cursor-pointer">
                        <img 
                          src={news.image || 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3'} 
                          alt={news.title}
                          className="w-full h-48 object-cover"
                        />
                        <CardContent className="p-6">
                          <div className="flex items-center text-gray-500 mb-3">
                            <Calendar className="w-4 h-4 mr-2" />
                            <time className="text-sm">{formatDate(news.publishedAt!)}</time>
                          </div>
                          <h3 className="text-lg font-poppins font-semibold text-netro-dark mb-3 line-clamp-2">
                            {news.title}
                          </h3>
                          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                            {news.excerpt}
                          </p>
                          <div className="flex items-center text-netro-primary font-semibold">
                            <span>Devamını Oku</span>
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </div>
                        </CardContent>
                      </div>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to News */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <Link href="/haberler">
            <Button className="bg-netro-primary hover:bg-netro-secondary">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Tüm Haberlere Dön
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
