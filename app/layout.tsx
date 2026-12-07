import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import GoogleAnalyticsScript from "@/components/GoogleAnalyticsScript";
import OrganizationSchema from "@/components/OrganizationSchema";
import WebSiteSchema from "@/components/WebSiteSchema";
import CookieBanner from "@/components/CookieBanner";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";
import { inlineHeadConsentScript } from "@/lib/consentValidator";
import { shouldLoadAdSense } from "@/lib/adsenseConfig";
import Link from "next/link";
import { Facebook } from "lucide-react";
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
  metadataBase: new URL('https://pezcode.me'),
  title: "Pezcode - Acuariofilia Inteligente",
  description: "Plataforma de divulgación acuariófila con calculadora técnica de litraje y rigor científico para el cuidado responsable de acuarios de agua dulce.",
  keywords: ["acuariofilia", "calculadora de litraje", "peces de agua dulce", "volumen de acuario", "cuidados de peces", "pezcode", "acuarios"],
  authors: [{ name: "M.M" }],
  icons: {
    icon: '/images/iconopezcodeicon.ico',
    shortcut: '/images/iconopezcodeicon.ico',
  },
  openGraph: {
    title: "Pezcode - Acuariofilia Inteligente",
    description: "Plataforma de divulgación acuariófila con calculadora técnica de litraje y rigor científico para el cuidado responsable de acuarios de agua dulce.",
    url: 'https://pezcode.me',
    siteName: 'Pezcode',
    images: [
      {
        url: '/pezcode_banner.png',
        width: 1200,
        height: 630,
        alt: 'Pezcode - Plataforma de Acuariofilia Inteligente',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Pezcode - Acuariofilia Inteligente",
    description: "Plataforma de divulgación acuariófila con calculadora técnica de litraje y rigor científico para el cuidado responsable de acuarios de agua dulce.",
  },
  other: {
    "google-adsense-account": "ca-pub-3749149522926362",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const loadAdSense = shouldLoadAdSense();

  return (
    <html lang="es">
      <head>
        {/* Google Consent Mode v2: Estado inicial por defecto (denegado) antes de cargar cualquier SDK */}
        <script
          id="google-consent-mode-init"
          dangerouslySetInnerHTML={{
            __html: inlineHeadConsentScript,
          }}
        />
        {/* Verificación de cuenta AdSense — visible en HTML estático */}
        <meta name="google-adsense-account" content="ca-pub-3749149522926362" />
        {/* Script AdSense directo en el head — omitido automáticamente en previews */}
        {loadAdSense && (
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3749149522926362"
            crossOrigin="anonymous"
          />
        )}
        <link rel="preconnect" href="https://fundingchoicesmessages.google.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        {loadAdSense && (
          <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}
      >
        <GoogleAnalyticsScript />
        <OrganizationSchema />
        <WebSiteSchema />
        <CookieBanner />
        <Navbar />

        {/* Contenedor principal */}
        <div className="min-h-screen flex flex-col">

          <main className="grow min-h-[85vh]">
            {children}
          </main>

          <footer className="bg-[#0f172a] text-slate-300 pt-16 pb-8 mt-auto border-t border-slate-800">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">

              {/* Columna 1: Brand */}
              <div className="md:col-span-2 space-y-6">
                <div className="flex items-center gap-2 text-white font-black text-2xl tracking-tight">
                  <div className="bg-blue-600 p-1.5 rounded-lg shadow-lg shadow-blue-900/50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l-2-1v-2.5" /></svg>
                  </div>
                  Pezcode
                </div>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                  Plataforma educativa de referencia sobre acuariofilia y cuidado responsable de peces de agua dulce y ecosistemas plantados.
                </p>
                <div className="flex gap-4 pt-2 h-[40px]">
                  <a
                    href="https://www.facebook.com/profile.php?id=61587282956434"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer hover:scale-110"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
                <div className="min-h-[20px]">
                  <Link href="/seguridad" className="text-xs text-slate-500 hover:text-blue-400 transition-colors">
                    Compromiso con la seguridad y calidad →
                  </Link>
                </div>
              </div>

              {/* Columna 2: Navegación */}
              <div>
                <h4 className="text-white font-bold text-lg mb-6">Explorar</h4>
                <ul className="space-y-4 text-sm">
                  <li><Link href="/" className="hover:text-blue-400 transition-colors flex items-center gap-2">→ Inicio</Link></li>
                  <li><Link href="/peces" className="hover:text-cyan-400 transition-colors flex items-center gap-2">→ Peces</Link></li>
                  <li><Link href="/#calculadora-litraje" className="hover:text-cyan-400 transition-colors flex items-center gap-2">→ Calculadora de Litraje</Link></li>
                  <li><Link href="/sobre-nosotros" className="hover:text-blue-400 transition-colors flex items-center gap-2">→ Sobre Nosotros</Link></li>
                  <li><Link href="/contacto" className="hover:text-blue-400 transition-colors flex items-center gap-2">→ Contacto</Link></li>
                  <li><Link href="/seguridad" className="hover:text-blue-400 transition-colors flex items-center gap-2">→ Seguridad y Calidad</Link></li>
                </ul>
              </div>

              {/* Columna 3: Legal */}
              <div>
                <h4 className="text-white font-bold text-lg mb-6">Legal</h4>
                <ul className="space-y-4 text-sm">
                  <li><Link href="/privacidad" className="hover:text-blue-400 transition-colors">Política de Privacidad</Link></li>
                  <li><Link href="/terminos" className="hover:text-blue-400 transition-colors">Términos de Servicio</Link></li>
                  <li><Link href="/cookies" className="hover:text-blue-400 transition-colors">Política de Cookies</Link></li>
                  <li><Link href="/avisos" className="hover:text-blue-400 transition-colors">Avisos Legales</Link></li>
                  <li><Link href="/contacto" className="hover:text-blue-400 transition-colors">Contacto</Link></li>
                  <li><Link href="/sobre-nosotros" className="hover:text-blue-400 transition-colors font-bold text-white">Sobre Nosotros</Link></li>
                  <li><CookiePreferencesButton className="hover:text-blue-400 transition-colors cursor-pointer text-left text-slate-300 text-sm" /></li>
                </ul>
              </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
              <p>© 2026 Pezcode. Todos los derechos reservados.</p>
              <p className="flex items-center gap-1 mt-2 md:mt-0">
                Creado con <span className="text-red-500 animate-pulse">❤</span> por Michael Q.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
