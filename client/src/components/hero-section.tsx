import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay z-10" />
      
      {/* Content */}
      <div className="container mx-auto px-4 text-center text-white relative z-20">
        <h1 className="text-5xl lg:text-6xl font-poppins font-bold mb-6 fade-in">
          Geleceğin <span className="text-netro-accent">Altyapısını</span> İnşa Ediyoruz
        </h1>
        <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto fade-in">
          Yirmi yılı aşkın inşaat, mühendislik ve proje geliştirme deneyimi ile geleceği şekillendiren 
          yenilikçi çözümler sunuyoruz.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
          <Link href="/projeler">
            <Button size="lg" className="bg-netro-accent hover:bg-yellow-500 text-white px-8 py-4 text-lg">
              Projelerimizi İnceleyin
            </Button>
          </Link>
          <Link href="/iletisim">
            <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-netro-primary px-8 py-4 text-lg">
              İletişime Geçin
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <ChevronDown className="w-4 h-4 text-white mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
