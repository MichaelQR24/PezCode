'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { Settings, ShieldCheck, Check, X } from 'lucide-react';

import {
  CookiePreferences,
  STORAGE_KEY,
  CURRENT_CONSENT_VERSION,
  isValidConsent,
  syncGoogleConsent,
  TCFData,
  registerTCFEventListener,
  openCookieSettingsOrCMP,
  WindowWithPrivacyExtensions,
} from '@/lib/consentValidator';

export type { CookiePreferences, TCFData };
export { STORAGE_KEY, CURRENT_CONSENT_VERSION, isValidConsent, syncGoogleConsent, registerTCFEventListener };

export default function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const [marketingAllowed, setMarketingAllowed] = useState(false);
  const isCmpHandlingRef = useRef(false);

  const applyPreferences = useCallback((analytics: boolean, marketing: boolean) => {
    // Si la CMP certificada está gestionando el tráfico europeo, la decisión publicitaria
    // es soberana de la CMP; PezCode no emite señales de marketing contradictorias.
    const effectiveMarketing = isCmpHandlingRef.current ? false : marketing;
    const prefs: CookiePreferences = {
      version: 2,
      timestamp: Date.now(),
      technical: true,
      analytics,
      marketing: effectiveMarketing,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage write errors (e.g. incognito quota)
    }
    syncGoogleConsent(analytics, effectiveMarketing);
    setAnalyticsAllowed(analytics);
    setMarketingAllowed(effectiveMarketing);
    setShowBanner(false);
    setIsConfiguring(false);
  }, []);

  useEffect(() => {
    setMounted(true);
    let hasValidConsent = false;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        if (saved === 'accepted') {
          // Consentimiento legado no granular: invalidar y solicitar elección explícita v2
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {
            // ignore
          }
          setAnalyticsAllowed(false);
          setMarketingAllowed(false);
          syncGoogleConsent(false, false);
          hasValidConsent = false;
        } else {
          const parsed: unknown = JSON.parse(saved);
          if (isValidConsent(parsed)) {
            setAnalyticsAllowed(parsed.analytics);
            setMarketingAllowed(parsed.marketing);
            syncGoogleConsent(parsed.analytics, parsed.marketing);
            hasValidConsent = true;
          } else {
            // Estructura o versión inválida / manipulada: invalidar y solicitar elección
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch {
              // ignore
            }
            setAnalyticsAllowed(false);
            setMarketingAllowed(false);
            syncGoogleConsent(false, false);
            hasValidConsent = false;
          }
        }
      }
    } catch {
      // Storage parsing failure, invalidar y solicitar elección
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      setAnalyticsAllowed(false);
      setMarketingAllowed(false);
      syncGoogleConsent(false, false);
      hasValidConsent = false;
    }

    // Prevención de doble banner y coexistencia con la CMP certificada (IAB TCF v2.4 / Google Funding Choices)
    let isCmpHandling = false;

    const handleTCF = (tcData: TCFData) => {
      // Si el RGPD aplica al visitante (EEE, Reino Unido, Suiza)
      if (tcData.gdprApplies === true) {
        isCmpHandling = true;
        isCmpHandlingRef.current = true;

        // 1. Evitar dos banners simultáneos: si la CMP muestra su UI o está gestionando, ocultar banner propio
        if (tcData.eventStatus === 'cmpuishown') {
          setShowBanner(false);
        } else if (
          tcData.eventStatus === 'useractioncomplete' ||
          tcData.eventStatus === 'tcloaded'
        ) {
          setShowBanner(false);

          // 2. No inferir consentimiento por la mera presencia de __tcfapi
          // Solo actualizar señales si el Propósito 1 (Almacenamiento en dispositivo) fue otorgado
          const purpose1Consent = Boolean(tcData.purpose?.consents?.[1]);
          const adConsent = Boolean(
            purpose1Consent &&
            tcData.purpose?.consents?.[3] &&
            tcData.purpose?.consents?.[4]
          );

          if (purpose1Consent) {
            syncGoogleConsent(true, adConsent);
            setAnalyticsAllowed(true);
            setMarketingAllowed(adConsent);
          } else {
            // Rechazo o falta de consentimiento: estrictamente denegado
            syncGoogleConsent(false, false);
            setAnalyticsAllowed(false);
            setMarketingAllowed(false);
          }
        }
      } else if (tcData.gdprApplies === false) {
        // Visitante fuera del ámbito de la CMP europea: PezCode asume la gestión de cookies
        isCmpHandling = false;
        isCmpHandlingRef.current = false;
        if (!hasValidConsent) {
          setShowBanner(true);
        }
      }
    };

    let cleanupTCF = registerTCFEventListener(handleTCF);

    // Ventana de gracia de hasta 500ms (conforme a wait_for_update: 500 de Google Consent Mode v2)
    // para permitir que el loader asíncrono de la CMP (__tcfapi) reporte si toma el control
    let pollCount = 0;
    const pollInterval = setInterval(() => {
      pollCount++;
      if (!cleanupTCF) {
        cleanupTCF = registerTCFEventListener(handleTCF);
      }
      if (cleanupTCF || pollCount >= 10) {
        clearInterval(pollInterval);
        // Si tras la ventana de gracia ninguna CMP certificada ha tomado control y no hay consentimiento previo, mostrar aviso propio
        if (!isCmpHandling && !hasValidConsent) {
          setShowBanner(true);
        }
      }
    }, 50);

    const openListener = () => {
      if (isCmpHandlingRef.current) {
        openCookieSettingsOrCMP();
        const w = window as unknown as WindowWithPrivacyExtensions;
        if (w.googlefc && typeof w.googlefc.showRevocationMessage === 'function') {
          return;
        }
      }
      setShowBanner(true);
      setIsConfiguring(true);
    };

    window.addEventListener('pezcode-open-cookie-settings', openListener);
    return () => {
      clearInterval(pollInterval);
      if (cleanupTCF) {
        cleanupTCF();
      }
      window.removeEventListener('pezcode-open-cookie-settings', openListener);
    };
  }, []);

  if (!mounted || !showBanner) return null;

  return (
    <aside
      aria-label="Gestión de consentimiento de cookies y privacidad"
      role="dialog"
      aria-modal="true"
      className="fixed bottom-0 left-0 right-0 z-[60] p-2.5 sm:p-4 md:p-6 animate-in slide-in-from-bottom-full duration-500"
    >
      <div className="max-w-4xl mx-auto max-h-[90vh] overflow-y-auto bg-slate-900/98 backdrop-blur-xl text-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border border-slate-700/80 overscroll-contain">
        <div className="flex items-start justify-between gap-4 mb-3 sm:mb-4">
          <div className="flex items-center gap-2.5">
            <span className="text-xl sm:text-2xl" aria-hidden="true">🍪</span>
            <h2 className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-white">
              Tu privacidad y elección de cookies
            </h2>
          </div>
          {isConfiguring && (
            <button
              type="button"
              onClick={() => setIsConfiguring(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Cerrar panel de configuración"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
          En Pezcode respetamos tu autonomía digital. Empleamos cookies técnicas esenciales para el funcionamiento seguro de la plataforma y, con tu autorización expresa, cookies de análisis (Google Analytics 4) y de publicidad (Google AdSense) para evaluar el uso del sitio y mantener el acceso libre a nuestras calculadoras y atlas. Puedes aceptar todas, rechazarlas o configurar tus preferencias. Conoce más en nuestra{' '}
          <Link href="/cookies" className="text-cyan-400 hover:underline font-medium">
            Política de Cookies
          </Link>{' '}
          y nuestra{' '}
          <Link href="/privacidad" className="text-cyan-400 hover:underline font-medium">
            Política de Privacidad
          </Link>.
        </p>

        {isConfiguring && (
          <div className="my-4 p-3.5 sm:p-5 bg-slate-800/80 rounded-xl sm:rounded-2xl border border-slate-700 space-y-3 sm:space-y-4">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
              <Settings size={16} /> Configuración granular de cookies
            </h3>

            {/* Cookie técnica */}
            <div className="flex items-start justify-between gap-3 p-2.5 sm:p-3 bg-slate-900/60 rounded-xl border border-slate-800">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                  <span className="font-bold text-xs sm:text-sm text-white">Técnicas y Esenciales</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">
                    Obligatorias
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                  Imprescindibles para navegar, prevenir fallos de seguridad y recordar tus preferencias de privacidad. No almacenan datos de identificación personal.
                </p>
              </div>
              <input
                type="checkbox"
                checked={true}
                disabled
                className="mt-1 h-5 w-5 accent-blue-500 rounded cursor-not-allowed opacity-70"
                aria-label="Cookies técnicas obligatorias"
              />
            </div>

            {/* Cookie analítica */}
            <div className="flex items-start justify-between gap-3 p-2.5 sm:p-3 bg-slate-900/60 rounded-xl border border-slate-800">
              <div className="flex-1">
                <span className="font-bold text-xs sm:text-sm text-white block">Analíticas (Google Analytics 4)</span>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                  Permiten medir métricas agregadas de visitas, tiempo en página y navegación técnica para corregir errores y optimizar la velocidad del sitio.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={analyticsAllowed}
                  onChange={(e) => setAnalyticsAllowed(e.target.checked)}
                  className="sr-only peer"
                  aria-label="Permitir cookies analíticas"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Cookie publicidad */}
            <div className="flex items-start justify-between gap-3 p-2.5 sm:p-3 bg-slate-900/60 rounded-xl border border-slate-800">
              <div className="flex-1">
                <span className="font-bold text-xs sm:text-sm text-white block">Publicidad (Google AdSense)</span>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                  Facilitan anuncios relevantes y limitan la repetición publicitaria. Para visitantes del Espacio Económico Europeo (EEE), Reino Unido y Suiza, la entrega publicitaria se coordina conforme a los estándares de IAB TCF v2.4 y las políticas de consentimiento para usuarios de la UE de Google.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={marketingAllowed}
                  onChange={(e) => setMarketingAllowed(e.target.checked)}
                  className="sr-only peer"
                  aria-label="Permitir cookies de publicidad"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        )}

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 pt-2">
          {isConfiguring ? (
            <>
              <button
                type="button"
                onClick={() => applyPreferences(analyticsAllowed, marketingAllowed)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 sm:py-3 px-5 sm:px-6 rounded-xl transition-all shadow-lg shadow-blue-900/40 text-xs sm:text-sm min-h-[44px] cursor-pointer"
              >
                <Check size={16} /> Guardar mis preferencias
              </button>
              <button
                type="button"
                onClick={() => applyPreferences(false, false)}
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl transition-all border border-slate-700 text-xs sm:text-sm min-h-[44px] cursor-pointer"
              >
                Rechazar no esenciales
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsConfiguring(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl transition-all border border-slate-700 text-xs sm:text-sm min-h-[44px] cursor-pointer order-3 sm:order-1"
              >
                <Settings size={14} /> Configurar
              </button>
              <button
                type="button"
                onClick={() => applyPreferences(false, false)}
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl transition-all border border-slate-700 text-xs sm:text-sm min-h-[44px] cursor-pointer order-2 sm:order-2"
              >
                Rechazar no esenciales
              </button>
              <button
                type="button"
                onClick={() => applyPreferences(true, true)}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-xl transition-all shadow-lg shadow-blue-900/40 text-xs sm:text-sm min-h-[44px] cursor-pointer order-1 sm:order-3"
              >
                Aceptar todo
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
