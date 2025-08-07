import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MobileMenu } from "./mobile-menu";
import { Building2, Menu, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function Header() {
  const [location] = useLocation();

  return (
    <>
      {/* Top Bar */}
      <div className="bg-netro-dark text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              info@netrogroup.com
            </span>
            <span className="flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              +90 212 555 0123
            </span>
          </div>
          <div className="hidden md:flex space-x-4">
            <a href="#" className="hover:text-netro-accent transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-netro-accent transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-netro-accent transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-netro-accent transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="bg-netro-primary text-white px-4 py-2 rounded-lg font-poppins font-bold text-xl flex items-center">
                <Building2 className="w-6 h-6 mr-2" />
                NETRO
              </div>
              <span className="ml-3 font-poppins font-semibold text-netro-dark hidden sm:block">
                İnşaat Grubu
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link href="/" className={`text-netro-dark hover:text-netro-primary transition-colors font-medium ${location === '/' ? 'text-netro-primary' : ''}`}>
                Anasayfa
              </Link>
              
              <div className="relative group">
                <span className="text-netro-dark hover:text-netro-primary transition-colors font-medium cursor-pointer flex items-center">
                  Kurumsal <span className="ml-1 text-xs">▼</span>
                </span>
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link href="/kurumsal/sirket-profili" className="block px-4 py-2 hover:bg-netro-light transition-colors">
                    Şirket Profili
                  </Link>
                  <Link href="/kurumsal/vizyon-ve-misyon" className="block px-4 py-2 hover:bg-netro-light transition-colors">
                    Vizyon ve Misyon
                  </Link>
                  <Link href="/kurumsal/kalite-politikasi" className="block px-4 py-2 hover:bg-netro-light transition-colors">
                    Kalite Politikası
                  </Link>
                  <Link href="/kurumsal/kariyer" className="block px-4 py-2 hover:bg-netro-light transition-colors">
                    Kariyer
                  </Link>
                </div>
              </div>

              <Link href="/faaliyet-alanlari" className={`text-netro-dark hover:text-netro-primary transition-colors font-medium ${location === '/faaliyet-alanlari' ? 'text-netro-primary' : ''}`}>
                Faaliyet Alanları
              </Link>

              <div className="relative group">
                <span className="text-netro-dark hover:text-netro-primary transition-colors font-medium cursor-pointer flex items-center">
                  Projeler <span className="ml-1 text-xs">▼</span>
                </span>
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link href="/projeler" className="block px-4 py-2 hover:bg-netro-light transition-colors">
                    Tüm Projeler
                  </Link>
                  <Link href="/projeler/devam-eden-projeler" className="block px-4 py-2 hover:bg-netro-light transition-colors">
                    Devam Eden Projeler
                  </Link>
                  <Link href="/projeler/biten-projeler" className="block px-4 py-2 hover:bg-netro-light transition-colors">
                    Biten Projeler
                  </Link>
                </div>
              </div>

              <Link href="/referanslar" className={`text-netro-dark hover:text-netro-primary transition-colors font-medium ${location === '/referanslar' ? 'text-netro-primary' : ''}`}>
                Referanslar
              </Link>
              
              <Link href="/haberler" className={`text-netro-dark hover:text-netro-primary transition-colors font-medium ${location === '/haberler' ? 'text-netro-primary' : ''}`}>
                Haberler
              </Link>
              
              <Link href="/iletisim" className={`text-netro-dark hover:text-netro-primary transition-colors font-medium ${location === '/iletisim' ? 'text-netro-primary' : ''}`}>
                İletişim
              </Link>
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <MobileMenu />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
