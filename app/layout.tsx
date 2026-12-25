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
        <a href="#contenido-principal" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-[#061525] focus:px-4 focus:py-3 focus:text-white focus:outline-2 focus:outline-cyan-300">Saltar al contenido principal</a>
        <Navbar />

        {/* Contenedor principal */}
        <div className="min-h-screen flex flex-col">

          <main id="contenido-principal" tabIndex={-1} className="grow min-h-[85vh] scroll-mt-24 focus-visible:outline-2 focus-visible:outline-sky-600">
            {children}
          </main>

          <footer data-testid="site-footer" className="font-sans bg-[#061525] text-slate-300 pt-10 sm:pt-12 pb-6 mt-auto border-t border-sky-200/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] gap-8 lg:gap-12">
              <div className="sm:col-span-2 lg:col-span-1 min-w-0">
                <Link href="/" className="inline-flex items-center gap-2.5 text-white text-2xl font-extrabold tracking-tight rounded-lg focus-visible:outline-2 focus-visible:outline-cyan-300">
                  <span className="h-10 w-10 shrink-0 rounded-lg overflow-hidden bg-white flex items-center justify-center">
                    <img src="/images/iconopezcode.svg" alt="" width={40} height={40} className="object-contain" />
                  </span>
                  Pezcode
                </Link>
                <p className="text-slate-300 text-sm leading-relaxed max-w-sm mt-4">
                  Plataforma educativa sobre acuariofilia y cuidado responsable de peces de agua dulce y ecosistemas plantados.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-5">
                  <a href="https://www.facebook.com/profile.php?id=61587282956434" target="_blank" rel="noopener noreferrer"
                    className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/15 text-white focus-visible:outline-2 focus-visible:outline-cyan-300" aria-label="Facebook">
                    <Facebook className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <Link href="/seguridad" className="text-sm text-sky-200 hover:text-white py-3 rounded-sm focus-visible:outline-2 focus-visible:outline-cyan-300">
                    Seguridad y calidad →
                  </Link>
                </div>
              </div>
              <div>
                <h2 className="text-white font-semibold text-base mb-3">Explorar</h2>
                <ul className="text-sm">
                  {[
                    ['Inicio', '/'], ['Peces', '/peces'], ['Calculadora de litraje', '/#calculadora-litraje'],
                    ['Guías esenciales', '/#fundamentos-acuario'], ['Sobre nosotros', '/sobre-nosotros'], ['Contacto', '/contacto'],
                  ].map(([label, href]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center min-h-11 py-2 hover:text-white rounded-sm focus-visible:outline-2 focus-visible:outline-cyan-300">{label}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-white font-semibold text-base mb-3">Especies y herramientas</h2>
                <ul className="text-sm">
                  {[
                    ['Atlas de especies', '/atlas'], ['Buscador del Atlas', '/buscador'], ['Biblioteca de guías', '/aprende'],
                    ['Calculadoras', '/calculadoras'], ['Compatibilidad', '/compatibilidad'], ['Diagnóstico educativo', '/diagnostico'],
                    ['Trucos y ahorro', '/trucos-y-ahorro'], ['Glosario', '/glosario'], ['Preguntas frecuentes', '/faq'],
                  ].map(([label, href]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center min-h-11 py-2 hover:text-white rounded-sm focus-visible:outline-2 focus-visible:outline-cyan-300">{label}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-white font-semibold text-base mb-3">Legal y privacidad</h2>
                <ul className="text-sm">
                  {[
                    ['Política de privacidad', '/privacidad'], ['Términos de servicio', '/terminos'],
                    ['Política de cookies', '/cookies'], ['Avisos legales', '/avisos'],
                  ].map(([label, href]) => (
                    <li key={href}><Link href={href} className="inline-flex items-center min-h-11 py-2 hover:text-white rounded-sm focus-visible:outline-2 focus-visible:outline-cyan-300">{label}</Link></li>
                  ))}
                  <li><CookiePreferencesButton className="min-h-11 py-2 hover:text-white cursor-pointer text-left text-slate-300 text-sm rounded-sm focus-visible:outline-2 focus-visible:outline-cyan-300" /></li>
                </ul>
              </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
              <div className="pt-5 border-t border-sky-200/15 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-400">
                <p>Las imágenes de peces indicadas como creadas con IA son ilustrativas.</p>
                <p>© 2026 Pezcode. Todos los derechos reservados.</p>
                <p>Creado por Michael Q.</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
