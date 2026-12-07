'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Fish, Home, Menu, X } from 'lucide-react';

const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomeActive = pathname === '/';
  const isPecesActive = pathname === '/peces' || pathname.startsWith('/peces/');

  return (
    <>
      {/* --- BARRA DE NOTIFICACIÓN (oculta en Inicio, visible en el resto de páginas) --- */}
      {!isHomeActive && (
        <div
          className="bg-linear-to-r from-orange-500 via-red-500 to-pink-500 text-white text-xs md:text-sm font-bold py-2 text-center relative z-50"
          role="complementary"
          aria-label="Aviso de utilidad"
        >
          <Link
            href="/#calculadora-litraje"
            className="hover:underline flex items-center justify-center gap-1 w-full h-full cursor-pointer px-2"
          >
            <span>🤔 ¿No sabes cuántos litros tiene tu pecera?, aca puedes averiguarlo.</span>
            <span className="animate-bounce" aria-hidden="true">💧</span>
          </Link>
        </div>
      )}

      {/* --- BARRA DE NAVEGACIÓN PRINCIPAL --- */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm h-20">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          {/* LOGO */}
          <Link className="flex items-center gap-2.5 hover:opacity-90 transition-opacity" href="/">
            <div className="h-10 w-10 rounded-xl flex items-center justify-center shadow-blue-500/20 shadow-lg">
              <img
                src="/images/iconopezcode.svg"
                alt="Pezcode - Plataforma de Acuariofilia Inteligente"
                width={40}
                height={40}
                className="object-contain"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <span className="text-2xl font-black text-[#1e3a8a] tracking-tight">Pezcode</span>
          </Link>

          {/* MENU ESCRITORIO — Etapa 02.1: exclusivamente Inicio y Peces */}
          <div className="hidden xl:flex items-center gap-2">
            <Link
              className={`px-3.5 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1.5 border transition-all ${
                isHomeActive
                  ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'
                  : 'text-slate-600 hover:text-blue-600 border-slate-200 hover:border-blue-200'
              }`}
              href="/"
            >
              <Home size={16} aria-hidden="true" />
              <span>Inicio</span>
            </Link>

            <Link
              className={`px-3.5 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1.5 border transition-all ${
                isPecesActive
                  ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'
                  : 'text-slate-600 hover:text-blue-600 border-slate-200 hover:border-blue-200'
              }`}
              href="/peces"
            >
              <Fish size={16} aria-hidden="true" />
              <span>Peces</span>
            </Link>
          </div>

          {/* BOTON MENU MOVIL */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Cerrar menú principal' : 'Abrir menú principal'}
          >
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>

          {/* MENU MOVIL DESPLEGABLE — Etapa 02.1: exclusivamente Inicio y Peces */}
          {mobileMenuOpen && (
            <div
              id="mobile-menu"
              className="xl:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 py-4 px-4 shadow-lg z-50 max-h-[80vh] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200"
              role="navigation"
              aria-label="Menú de navegación móvil"
            >
              <div className="flex flex-col space-y-2">
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${
                    isHomeActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-blue-50'
                  }`}
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Home size={18} aria-hidden="true" />
                    Inicio
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${
                    isPecesActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-blue-50'
                  }`}
                  href="/peces"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Fish size={18} aria-hidden="true" />
                    Peces
                  </div>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
