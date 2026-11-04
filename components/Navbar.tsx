'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';
import {
  Fish,
  Compass,
  Lightbulb,
  Calculator,
  Heart,
  CircleHelp,
  Search,
  BookOpen,
  Menu,
  X,
  Stethoscope
} from 'lucide-react';

const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* --- BARRA DE NOTIFICACIÓN --- */}
      {/* CORRECCIÓN: Usamos 'bg-linear-to-r' en lugar de 'bg-gradient-to-r' */}
      <div
        className="bg-linear-to-r from-orange-500 via-red-500 to-pink-500 text-white text-xs md:text-sm font-bold py-2 text-center relative z-50"
        role="complementary"
        aria-label="Aviso de utilidad"
      >
        <Link href="/calculadoras" className="hover:underline flex items-center justify-center gap-1 w-full h-full cursor-pointer px-2">
          <span>🤔 ¿No sabes cuántos litros tiene tu pecera?, aca puedes averiguarlo.</span>
          <span className="animate-bounce" aria-hidden="true">💧</span>
        </Link>
      </div>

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

          {/* MENU ESCRITORIO */}
          <div className="hidden xl:flex items-center gap-1">

            {/* 1. INICIO */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/'
              ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'
              : 'text-slate-600 hover:text-blue-600'
              }`} href="/">
              <Fish size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Inicio</span>
              <span className="sm:hidden">In</span>
            </Link>

            {/* 2. ATLAS DE PECES */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/atlas'
              ? 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100'
              : 'text-slate-600 hover:text-orange-600'
              }`} href="/atlas">
              <Compass size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Atlas</span>
              <span className="sm:hidden">At</span>
            </Link>

            {/* 3. TRUCOS & AHORRO */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/trucos-y-ahorro'
              ? 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100'
              : 'text-slate-600 hover:text-red-600'
              }`} href="/trucos-y-ahorro">
              <Lightbulb size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Trucos</span>
              <span className="sm:hidden">Tr</span>
            </Link>

            {/* 4. CALCULADORAS */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/calculadoras'
              ? 'bg-green-50 text-green-600 border-green-100 hover:bg-green-100'
              : 'text-slate-600 hover:text-green-600'
              }`} href="/calculadoras">
              <Calculator size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Calculadoras</span>
              <span className="sm:hidden">C</span>
            </Link>

            {/* 5. COMPATIBILIDAD */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/compatibilidad'
              ? 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100'
              : 'text-slate-600 hover:text-purple-600'
              }`} href="/compatibilidad">
              <Heart size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Compatibilidad</span>
              <span className="sm:hidden">C</span>
            </Link>

            {/* 6. FAQ */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/faq'
              ? 'bg-yellow-50 text-yellow-600 border-yellow-100 hover:bg-yellow-100'
              : 'text-slate-600 hover:text-yellow-600'
              }`} href="/faq">
              <CircleHelp size={16} aria-hidden="true" />
              <span className="hidden sm:inline">FAQ</span>
              <span className="sm:hidden">F</span>
            </Link>

            {/* 7. BUSCADOR */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/buscador'
              ? 'bg-cyan-50 text-cyan-600 border-cyan-100 hover:bg-cyan-100'
              : 'text-slate-600 hover:text-cyan-600'
              }`} href="/buscador">
              <Search size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Buscar</span>
              <span className="sm:hidden">B</span>
            </Link>
            {/* 8. APRENDE */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/aprende'
              ? 'bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100'
              : 'text-slate-600 hover:text-pink-600'
              }`} href="/aprende">
              <BookOpen size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Aprende</span>
              <span className="sm:hidden">A</span>
            </Link>

            {/* 9. DIAGNÓSTICO */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/diagnostico'
              ? 'bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100'
              : 'text-slate-600 hover:text-rose-600 font-extrabold'
              }`} href="/diagnostico">
              <Stethoscope size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Diagnóstico</span>
              <span className="sm:hidden">D</span>
            </Link>
          </div>

          {/* BOTON MENU MOVIL */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Cerrar menú principal" : "Abrir menú principal"}
          >
            <Menu size={24} aria-hidden="true" />
          </button>

          {/* MENU MOVIL DESPLEGABLE */}
          {mobileMenuOpen && (
            <div
              id="mobile-menu"
              className="xl:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 py-4 px-4 shadow-lg z-50 max-h-[80vh] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200"
              role="navigation"
              aria-label="Menú de navegación móvil"
            >
              <div className="flex flex-col space-y-2">
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Fish size={18} aria-hidden="true" />
                    Inicio
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/atlas'
                    ? 'bg-orange-600 text-white'
                    : 'text-slate-700 hover:bg-orange-50'
                    }`}
                  href="/atlas"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Compass size={18} aria-hidden="true" />
                    Atlas de Peces
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/trucos-y-ahorro'
                    ? 'bg-red-600 text-white'
                    : 'text-slate-700 hover:bg-red-50'
                    }`}
                  href="/trucos-y-ahorro"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Lightbulb size={18} aria-hidden="true" />
                    Trucos & Ahorro
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/calculadoras'
                    ? 'bg-green-600 text-white'
                    : 'text-slate-700 hover:bg-green-50'
                    }`}
                  href="/calculadoras"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Calculator size={18} aria-hidden="true" />
                    Calculadoras
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/compatibilidad'
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-700 hover:bg-purple-50'
                    }`}
                  href="/compatibilidad"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Heart size={18} aria-hidden="true" />
                    Compatibilidad
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/faq'
                    ? 'bg-yellow-600 text-white'
                    : 'text-slate-700 hover:bg-yellow-50'
                    }`}
                  href="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <CircleHelp size={18} aria-hidden="true" />
                    Preguntas Frecuentes
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/buscador'
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-700 hover:bg-cyan-50'
                    }`}
                  href="/buscador"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Search size={18} aria-hidden="true" />
                    Buscador
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/aprende'
                    ? 'bg-pink-600 text-white'
                    : 'text-slate-700 hover:bg-pink-50'
                    }`}
                  href="/aprende"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <BookOpen size={18} aria-hidden="true" />
                    Aprende
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/diagnostico'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-700 hover:bg-rose-50'
                    }`}
                  href="/diagnostico"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <Stethoscope size={18} aria-hidden="true" />
                    Diagnóstico Pro
                  </div>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav >
    </>
  );
};

export default Navbar;