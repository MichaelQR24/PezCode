'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm h-20">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <Link className="flex items-center gap-2.5 hover:opacity-90 transition-opacity" href="/">
          <div className="bg-[#2563eb] h-10 w-10 rounded-xl flex items-center justify-center text-white shadow-blue-500/20 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"></path>
              <path d="M18 13v.5"></path>
              <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"></path>
              <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"></path>
            </svg>
          </div>
          <span className="text-2xl font-black text-[#1e3a8a] tracking-tight">Pezcode</span>
        </Link>
        <div className="hidden lg:flex items-center gap-4">
          <Link className={`px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 border transition-all ${
            pathname === '/'
              ? 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
          }`} href="/">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"></path>
              <path d="M18 13v.5"></path>
              <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"></path>
            </svg>
            Inicio
          </Link>
          <Link className={`px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 border transition-all ${
            pathname === '/trucos-y-ahorro'
              ? 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
          }`} href="/trucos-y-ahorro">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m14.5 12.5-8 8a2.119 2.119 0 0 1-3-3l8-8"></path>
              <path d="m16 16 6-6"></path>
              <path d="m8 8 6-6"></path>
              <path d="m9 7 8 8"></path>
              <path d="m21 11-8-8"></path>
            </svg>
            Trucos & Ahorro
          </Link>
          <Link className={`px-4 py-2 font-bold text-sm flex items-center gap-2 transition-colors ${
            pathname === '/calculadoras'
              ? 'text-[#1e3a8a] bg-blue-50 px-5 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
          }`} href="/calculadoras">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
          </Link>
          <Link className={`px-4 py-2 font-bold text-sm flex items-center gap-2 transition-colors ${
            pathname === '/compatibilidad'
              ? 'text-[#1e3a8a] bg-blue-50 px-5 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
          }`} href="/compatibilidad">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.28 3.6-1.28 5.09 0 1.49 1.28 1.49 3.36 0 4.64-1.49 1.28-3.6 1.28-5.09 0-1.49-1.28-1.49-3.36 0-4.64z"></path>
              <path d="M22 4c-1.88 0-3.68.96-4.75 2.6C16.18 4.96 14.38 4 12.5 4c-3.59 0-6.5 2.91-6.5 6.5 0 3.75 3.33 6.94 9.17 12.33l1.83 1.67 1.83-1.67C24.67 17.44 28 14.25 28 10.5 28 6.91 25.09 4 21.5 4z"></path>
            </svg>
            Compatibilidad
          </Link>
          <Link className={`px-4 py-2 font-bold text-sm flex items-center gap-2 transition-colors ${
            pathname === '/aprende'
              ? 'text-[#1e3a8a] bg-blue-50 px-5 rounded-full border border-blue-100'
              : 'text-slate-600 hover:text-[#1e3a8a]'
          }`} href="/aprende">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
            </svg>
            Aprende
          </Link>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" x2="20" y1="12" y2="12"></line>
            <line x1="4" x2="20" y1="6" y2="6"></line>
            <line x1="4" x2="20" y1="18" y2="18"></line>
          </svg>
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 py-4 px-4 shadow-lg z-50">
            <div className="flex flex-col space-y-3">
              <Link
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                  pathname === '/'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                }`}
                href="/"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                  pathname === '/trucos-y-ahorro'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                }`}
                href="/trucos-y-ahorro"
                onClick={() => setMobileMenuOpen(false)}
              >
                Trucos & Ahorro
              </Link>
              <Link
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                  pathname === '/calculadoras'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                }`}
                href="/calculadoras"
                onClick={() => setMobileMenuOpen(false)}
              >
                Calculadoras
              </Link>
              <Link
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                  pathname === '/compatibilidad'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                }`}
                href="/compatibilidad"
                onClick={() => setMobileMenuOpen(false)}
              >
                Compatibilidad
              </Link>
              <Link
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                  pathname === '/aprende'
                    ? 'bg-blue-500 text-white'
                    : 'text-slate-700 hover:bg-blue-50'
                }`}
                href="/aprende"
                onClick={() => setMobileMenuOpen(false)}
              >
                Aprende
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;