import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";
import { Building2 } from "lucide-react";

export function MobileMenu() {
  return (
    <div className="flex flex-col space-y-4 mt-8">
      <div className="flex items-center mb-6">
        <div className="bg-netro-primary text-white px-3 py-2 rounded-lg font-poppins font-bold text-lg flex items-center">
          <Building2 className="w-5 h-5 mr-2" />
          NETRO
        </div>
      </div>
      
      <Link href="/" className="text-lg font-medium text-netro-dark hover:text-netro-primary transition-colors">
        Anasayfa
      </Link>
      
      <Separator />
      
      <div className="space-y-2">
        <div className="text-lg font-medium text-netro-dark mb-2">Kurumsal</div>
        <Link href="/kurumsal/sirket-profili" className="block text-gray-600 hover:text-netro-primary transition-colors ml-4">
          Şirket Profili
        </Link>
        <Link href="/kurumsal/vizyon-ve-misyon" className="block text-gray-600 hover:text-netro-primary transition-colors ml-4">
          Vizyon ve Misyon
        </Link>
        <Link href="/kurumsal/kalite-politikasi" className="block text-gray-600 hover:text-netro-primary transition-colors ml-4">
          Kalite Politikası
        </Link>
        <Link href="/kurumsal/kariyer" className="block text-gray-600 hover:text-netro-primary transition-colors ml-4">
          Kariyer
        </Link>
      </div>
      
      <Separator />
      
      <Link href="/faaliyet-alanlari" className="text-lg font-medium text-netro-dark hover:text-netro-primary transition-colors">
        Faaliyet Alanları
      </Link>
      
      <Separator />
      
      <div className="space-y-2">
        <div className="text-lg font-medium text-netro-dark mb-2">Projeler</div>
        <Link href="/projeler" className="block text-gray-600 hover:text-netro-primary transition-colors ml-4">
          Tüm Projeler
        </Link>
        <Link href="/projeler/devam-eden-projeler" className="block text-gray-600 hover:text-netro-primary transition-colors ml-4">
          Devam Eden Projeler
        </Link>
        <Link href="/projeler/biten-projeler" className="block text-gray-600 hover:text-netro-primary transition-colors ml-4">
          Biten Projeler
        </Link>
      </div>
      
      <Separator />
      
      <Link href="/referanslar" className="text-lg font-medium text-netro-dark hover:text-netro-primary transition-colors">
        Referanslar
      </Link>
      
      <Link href="/haberler" className="text-lg font-medium text-netro-dark hover:text-netro-primary transition-colors">
        Haberler
      </Link>
      
      <Link href="/iletisim" className="text-lg font-medium text-netro-dark hover:text-netro-primary transition-colors">
        İletişim
      </Link>
    </div>
  );
}
