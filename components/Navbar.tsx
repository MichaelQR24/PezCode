'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';

function FishSearch() {
  return (
    <form action="/peces" method="get" role="search" className="flex min-w-0 items-center gap-2 rounded-xl border border-sky-200/20 bg-white/5 px-3 focus-within:border-cyan-300 focus-within:ring-2 focus-within:ring-cyan-400/30">
      <input name="q" type="search" required maxLength={100} autoComplete="off"
        aria-label="Buscar especies en PezCode" placeholder="Buscar peces..."
        className="min-w-0 w-full bg-transparent py-3 text-base xl:text-sm text-white placeholder:text-slate-400 outline-none" />
      <button type="submit" aria-label="Ir a resultados de peces" className="shrink-0 min-h-11 min-w-11 -mr-2 inline-flex items-center justify-center rounded-lg text-cyan-200 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-300">
        <Search size={19} aria-hidden="true" />
      </button>
    </form>
  );
}

const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);
  const isHomeActive = pathname === '/';
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const items = [
    { label: 'Inicio', href: '/', active: isHomeActive },
    { label: 'Peces', href: '/peces', active: isActive('/peces') },
    { label: 'Atlas', href: '/atlas', active: isActive('/atlas') },
    { label: 'Guías', href: '/aprende', active: isActive('/aprende') },
    { label: 'Calculadoras', href: '/calculadoras', active: isActive('/calculadoras') },
    { label: 'Compatibilidad', href: '/compatibilidad', active: isActive('/compatibilidad') },
    { label: 'Diagnóstico', href: '/diagnostico', active: isActive('/diagnostico') },
  ];

  return (
    <>
      {!isHomeActive && (
        <div
          className="bg-linear-to-r from-orange-500 via-red-500 to-pink-500 text-white text-xs md:text-sm font-bold py-2 text-center relative z-50"
          role="complementary"
          aria-label="Aviso de utilidad"
        >
          <Link href="/#calculadora-litraje" className="hover:underline flex items-center justify-center gap-1 w-full h-full cursor-pointer px-2">
            <span>🤔 ¿No sabes cuántos litros tiene tu pecera?, aca puedes averiguarlo.</span>
            <span aria-hidden="true">💧</span>
          </Link>
        </div>
      )}
      <nav aria-label="Navegación principal" className="font-sans sticky top-0 z-50 bg-[#061525] text-white border-b border-sky-200/10 h-16 sm:h-[72px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-5">
          <Link className="flex items-center shrink-0 gap-2.5 focus-visible:outline-2 focus-visible:outline-cyan-300 rounded-lg" href="/" onClick={() => setMobileMenuOpen(false)}>
            <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-white flex items-center justify-center overflow-hidden">
              <img src="/images/iconopezcode.svg" alt="Pezcode - Plataforma de Acuariofilia Inteligente" width={40} height={40} className="object-contain" loading="eager" fetchPriority="high" />
            </span>
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight">Pezcode</span>
          </Link>

          <div className="hidden xl:flex items-center gap-1">
            {items.map(item => (
              <Link key={item.href} href={item.href} aria-current={item.active ? 'page' : undefined}
                className={`min-h-11 px-3 inline-flex items-center rounded-lg font-semibold text-sm transition-colors focus-visible:outline-2 focus-visible:outline-cyan-300 ${item.active ? 'bg-sky-700 text-white' : 'text-slate-200 hover:bg-white/10 hover:text-white'}`}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden xl:block w-[230px]"><FishSearch /></div>
          <button ref={menuButtonRef} type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden w-11 h-11 inline-flex items-center justify-center text-white hover:bg-white/10 rounded-lg focus-visible:outline-2 focus-visible:outline-cyan-300"
            aria-expanded={mobileMenuOpen} aria-controls="mobile-menu" aria-label={mobileMenuOpen ? 'Cerrar menú principal' : 'Abrir menú principal'}>
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>

          {mobileMenuOpen && (
            <div id="mobile-menu" role="navigation" aria-label="Menú de navegación móvil"
              className="xl:hidden absolute top-full left-0 right-0 bg-[#061525] border-b border-sky-200/20 py-4 px-4 shadow-lg z-50 max-h-[75vh] overflow-y-auto">
              <FishSearch />
              <div className="flex flex-col gap-2 mt-4">
                {items.map(item => (
                  <Link key={item.href} href={item.href} aria-current={item.active ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-11 px-4 py-3 rounded-lg font-semibold text-sm focus-visible:outline-2 focus-visible:outline-cyan-300 ${item.active ? 'bg-sky-700 text-white' : 'text-slate-200 hover:bg-white/10'}`}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
