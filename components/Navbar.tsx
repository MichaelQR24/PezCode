'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image'; // <--- Importamos el componente optimizado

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
              {/* CORRECCIÓN: Usamos <Image /> de Next.js */}
              <Image
                src="/images/iconopezcode.svg"
                alt="Pezcode - Plataforma de Acuariofilia Inteligente"
                width={40}
                height={40}
                className="object-contain"
                priority // Carga prioritaria para el logo (LCP)
                unoptimized
              />
            </div>
            <span className="text-2xl font-black text-[#1e3a8a] tracking-tight">Pezcode</span>
          </Link>

          {/* MENU ESCRITORIO */}
          <div className="hidden lg:flex items-center gap-1">

            {/* 1. INICIO */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/'
              ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"></path>
                <path d="M18 13v.5"></path>
                <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"></path>
              </svg>
              <span className="hidden sm:inline">Inicio</span>
              <span className="sm:hidden">In</span>
            </Link>

            {/* 2. ATLAS DE PECES */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/atlas'
              ? 'bg-sky-50 text-sky-600 border-sky-100 hover:bg-sky-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/atlas">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
              <span className="hidden sm:inline">Atlas</span>
              <span className="sm:hidden">At</span>
            </Link>

            {/* 3. TRUCOS & AHORRO */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 border transition-all ${pathname === '/trucos-y-ahorro'
              ? 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/trucos-y-ahorro">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m14.5 12.5-8 8a2.119 2.119 0 0 1-3-3l8-8"></path>
                <path d="m16 16 6-6"></path>
                <path d="m8 8 6-6"></path>
                <path d="m9 7 8 8"></path>
                <path d="m21 11-8-8"></path>
              </svg>
              <span className="hidden sm:inline">Trucos</span>
              <span className="sm:hidden">Tr</span>
            </Link>

            {/* 4. CALCULADORAS */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 transition-colors ${pathname === '/calculadoras'
              ? 'text-[#1e3a8a] bg-blue-50 px-3 sm:px-4 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/calculadoras">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="16" height="20" x="4" y="2" rx="2"></rect>
                <line x1="8" x2="16" y1="6" y2="6"></line>
                <line x1="16" x2="16" y1="14" y2="18"></line>
                <path d="M16 10h.01"></path>
                <path d="M12 10h.01"></path>
                <path d="M8 10h.01"></path>
                <path d="M12 14h.01"></path>
                <path d="M8 14h.01"></path>
                <path d="M12 18h.01"></path>
                <path d="M8 18h.01"></path>
              </svg>
              <span className="hidden sm:inline">Calculadoras</span>
              <span className="sm:hidden">C</span>
            </Link>

            {/* 5. COMPATIBILIDAD */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 transition-colors ${pathname === '/compatibilidad'
              ? 'text-[#1e3a8a] bg-blue-50 px-3 sm:px-4 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/compatibilidad">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 14c1.49-1.28 3.6-1.28 5.09 0 1.49 1.28 1.49 3.36 0 4.64-1.49 1.28-3.6 1.28-5.09 0-1.49-1.28-1.49-3.36 0-4.64z"></path>
                <path d="M22 4c-1.88 0-3.68.96-4.75 2.6C16.18 4.96 14.38 4 12.5 4c-3.59 0-6.5 2.91-6.5 6.5 0 3.75 3.33 6.94 9.17 12.33l1.83 1.67 1.83-1.67C24.67 17.44 28 14.25 28 10.5 28 6.91 25.09 4 21.5 4z"></path>
              </svg>
              <span className="hidden sm:inline">Compatibilidad</span>
              <span className="sm:hidden">C</span>
            </Link>

            {/* 6. FAQ */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 transition-colors ${pathname === '/faq'
              ? 'text-[#1e3a8a] bg-blue-50 px-3 sm:px-4 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/faq">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" x2="12.01" y1="17" y2="17"></line>
              </svg>
              <span className="hidden sm:inline">FAQ</span>
              <span className="sm:hidden">F</span>
            </Link>

            {/* 7. BUSCADOR */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 transition-colors ${pathname === '/buscador'
              ? 'text-[#1e3a8a] bg-blue-50 px-3 sm:px-4 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/buscador">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              <span className="hidden sm:inline">Buscar</span>
              <span className="sm:hidden">B</span>
            </Link>

            {/* 8. APRENDE */}
            <Link className={`px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1 sm:gap-2 transition-colors ${pathname === '/aprende'
              ? 'text-[#1e3a8a] bg-blue-50 px-3 sm:px-4 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
              }`} href="/aprende">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
              <span className="hidden sm:inline">Aprende</span>
              <span className="sm:hidden">A</span>
            </Link>
          </div>

          {/* BOTON MENU MOVIL */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Cerrar menú principal" : "Abrir menú principal"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="4" x2="20" y1="12" y2="12"></line>
                  <line x1="4" x2="20" y1="6" y2="6"></line>
                  <line x1="4" x2="20" y1="18" y2="18"></line>
                </>
              )}
            </svg>
          </button>

          {/* MENU MOVIL DESPLEGABLE */}
          {mobileMenuOpen && (
            <div
              id="mobile-menu"
              className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 py-4 px-4 shadow-lg z-50 max-h-[80vh] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200"
              role="navigation"
              aria-label="Menú de navegación móvil"
            >
              <div className="flex flex-col space-y-2">
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"></path>
                      <path d="M18 13v.5"></path>
                      <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"></path>
                    </svg>
                    Inicio
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/atlas'
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-700 hover:bg-sky-50'
                    }`}
                  href="/atlas"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                    Atlas de Peces
                  </div>
                </Link>

                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/trucos-y-ahorro'
                    ? 'bg-purple-500 text-white'
                    : 'text-slate-700 hover:bg-purple-50'
                    }`}
                  href="/trucos-y-ahorro"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m14.5 12.5-8 8a2.119 2.119 0 0 1-3-3l8-8"></path>
                      <path d="m16 16 6-6"></path>
                      <path d="m8 8 6-6"></path>
                      <path d="m9 7 8 8"></path>
                      <path d="m21 11-8-8"></path>
                    </svg>
                    Trucos & Ahorro
                  </div>
                </Link>
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/calculadoras'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  href="/calculadoras"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="16" height="20" x="4" y="2" rx="2"></rect>
                      <line x1="8" x2="16" y1="6" y2="6"></line>
                      <line x1="16" x2="16" y1="14" y2="18"></line>
                      <path d="M16 10h.01"></path>
                      <path d="M12 10h.01"></path>
                      <path d="M8 10h.01"></path>
                      <path d="M12 14h.01"></path>
                      <path d="M8 14h.01"></path>
                      <path d="M12 18h.01"></path>
                      <path d="M8 18h.01"></path>
                    </svg>
                    Calculadoras
                  </div>
                </Link>
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/compatibilidad'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  href="/compatibilidad"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M19 14c1.49-1.28 3.6-1.28 5.09 0 1.49 1.28 1.49 3.36 0 4.64-1.49 1.28-3.6 1.28-5.09 0-1.49-1.28-1.49-3.36 0-4.64z"></path>
                      <path d="M22 4c-1.88 0-3.68.96-4.75 2.6C16.18 4.96 14.38 4 12.5 4c-3.59 0-6.5 2.91-6.5 6.5 0 3.75 3.33 6.94 9.17 12.33l1.83 1.67 1.83-1.67C24.67 17.44 28 14.25 28 10.5 28 6.91 25.09 4 21.5 4z"></path>
                    </svg>
                    Compatibilidad
                  </div>
                </Link>
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/faq'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  href="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                      <line x1="12" x2="12.01" y1="17" y2="17"></line>
                    </svg>
                    Preguntas Frecuentes
                  </div>
                </Link>
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/buscador'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  href="/buscador"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.3-4.3"></path>
                    </svg>
                    Buscador
                  </div>
                </Link>
                <Link
                  className={`px-4 py-3 rounded-lg font-bold text-sm transition-colors ${pathname === '/aprende'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  href="/aprende"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                    Aprende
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