import { Link } from "wouter";
import { Building2, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-netro-dark text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <div className="bg-netro-primary text-white px-4 py-2 rounded-lg font-poppins font-bold text-xl flex items-center">
                <Building2 className="w-6 h-6 mr-2" />
                NETRO
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Yirmi yılı aşkın deneyimi ile inşaat ve mühendislik alanında yenilikçi çözümler sunan lider şirket.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-netro-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-netro-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-netro-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-netro-accent transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-poppins font-semibold text-lg mb-6">Hızlı Linkler</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-white transition-colors">Anasayfa</Link></li>
              <li><Link href="/kurumsal/sirket-profili" className="text-gray-300 hover:text-white transition-colors">Şirket Profili</Link></li>
              <li><Link href="/projeler" className="text-gray-300 hover:text-white transition-colors">Projeler</Link></li>
              <li><Link href="/faaliyet-alanlari" className="text-gray-300 hover:text-white transition-colors">Hizmetler</Link></li>
              <li><Link href="/haberler" className="text-gray-300 hover:text-white transition-colors">Haberler</Link></li>
              <li><Link href="/iletisim" className="text-gray-300 hover:text-white transition-colors">İletişim</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-poppins font-semibold text-lg mb-6">Hizmetlerimiz</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300">İnşaat ve Taahhüt</span></li>
              <li><span className="text-gray-300">Hafriyat</span></li>
              <li><span className="text-gray-300">Mimarlık</span></li>
              <li><span className="text-gray-300">Madencilik</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-poppins font-semibold text-lg mb-6">İletişim Bilgileri</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-netro-accent mt-1 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">
                    Maslak Mahallesi, Büyükdere Caddesi No: 123<br />
                    Sarıyer, İstanbul, Türkiye
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-netro-accent mr-3" />
                <span className="text-gray-300">+90 212 555 0123</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-netro-accent mr-3" />
                <span className="text-gray-300">info@netrogroup.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-300">
            &copy; 2023 Netro İnşaat Grubu. Tüm hakları saklıdır. | 
            <a href="#" className="hover:text-white transition-colors ml-1">Gizlilik Politikası</a> | 
            <a href="#" className="hover:text-white transition-colors ml-1">Kullanım Şartları</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
