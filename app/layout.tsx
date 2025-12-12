import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pezcode",
  description: "Tu sitio para trucos, calculadoras y aprendizaje",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <div className="min-h-screen flex flex-col">
          {children}
          <footer className="bg-[#0f172a] text-slate-300 py-16 mt-auto">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">

              {/* Columna 1: Brand */}
              <div className="md:col-span-2 space-y-6">
                <div className="flex items-center gap-2 text-white font-black text-2xl tracking-tight">
                  <div className="bg-blue-600 p-1.5 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
                  </div>
                  Pezcode
                </div>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                  La plataforma líder en educación acuariófila. Nuestra misión es fomentar la tenencia responsable de peces a través de la tecnología y la educación accesible.
                </p>
                <div className="flex gap-4 pt-2">
                   {/* Social Icons Placeholder */}
                   {['FB', 'IG', 'TW'].map((social) => (
                     <div key={social} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold hover:bg-blue-600 hover:text-white transition-colors cursor-pointer">
                       {social}
                     </div>
                   ))}
                </div>
              </div>

              {/* Columna 2: Explorar */}
              <div>
                <h4 className="text-white font-bold text-lg mb-6">Explorar</h4>
                <ul className="space-y-4 text-sm">
                  <li><a href="/calculadora" className="hover:text-blue-400 transition-colors">→ Calculadora</a></li>
                  <li><a href="/compatibilidad" className="hover:text-blue-400 transition-colors">→ Compatibilidad</a></li>
                  <li><a href="/guias" className="hover:text-blue-400 transition-colors">→ Guías para Principiantes</a></li>
                </ul>
              </div>

              {/* Columna 3: Legal */}
              <div>
                <h4 className="text-white font-bold text-lg mb-6">Legal</h4>
                <ul className="space-y-4 text-sm">
                  <li><a href="/privacidad" className="hover:text-blue-400 transition-colors">Política de Privacidad</a></li>
                  <li><a href="/terminos" className="hover:text-blue-400 transition-colors">Términos de Servicio</a></li>
                  <li><a href="/contacto" className="hover:text-blue-400 transition-colors">Contacto</a></li>
                </ul>
              </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
              <p>© 2024 Pezcode. Todos los derechos reservados.</p>
              <p className="flex items-center gap-1 mt-2 md:mt-0">
                 Creado con <span className="text-red-500">❤</span> por Michael
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
