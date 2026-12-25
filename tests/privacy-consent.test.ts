import fs from 'fs';
import path from 'path';
import { describe, it, expect, beforeEach } from 'vitest';
import {
  syncGoogleConsent,
  syncGoogleConsentGranular,
  mapTCFToConsentSignals,
  isValidConsent,
  CookiePreferences,
  STORAGE_KEY,
  CURRENT_CONSENT_VERSION,
  inlineHeadConsentScript,
  registerTCFEventListener,
  openCookieSettingsOrCMP,
  TCFData,
  WindowWithPrivacyExtensions,
} from '@/lib/consentValidator';

describe('Privacidad, Consentimiento y Google Consent Mode v2 (Fase 14)', () => {
  beforeEach(() => {
    // Reset window mock
    delete (window as unknown as { dataLayer?: unknown[] }).dataLayer;
    delete (window as unknown as { gtag?: unknown }).gtag;
  });

  describe('Función isValidConsent (Validación estricta de esquema v2)', () => {
    it('debe aceptar objetos con esquema v2 estrictamente correcto y timestamp positivo', () => {
      const validPrefs: CookiePreferences = {
        version: CURRENT_CONSENT_VERSION,
        timestamp: Date.now(),
        technical: true,
        analytics: true,
        marketing: false,
      };
      expect(isValidConsent(validPrefs)).toBe(true);

      const validDeniedAll: CookiePreferences = {
        version: CURRENT_CONSENT_VERSION,
        timestamp: Date.now(),
        technical: true,
        analytics: false,
        marketing: false,
      };
      expect(isValidConsent(validDeniedAll)).toBe(true);
    });

    it('debe rechazar almacenamiento nulo, indefinido o primitivo (incluyendo valor legado "accepted")', () => {
      expect(isValidConsent(null)).toBe(false);
      expect(isValidConsent(undefined)).toBe(false);
      expect(isValidConsent('accepted')).toBe(false);
      expect(isValidConsent(12345)).toBe(false);
      expect(isValidConsent(true)).toBe(false);
    });

    it('debe rechazar versiones antiguas (v1) o versiones ausentes', () => {
      const legacyV1 = {
        version: 1,
        timestamp: Date.now(),
        technical: true,
        analytics: true,
        marketing: true,
      };
      expect(isValidConsent(legacyV1)).toBe(false);

      const noVersion = {
        timestamp: Date.now(),
        technical: true,
        analytics: true,
        marketing: true,
      };
      expect(isValidConsent(noVersion)).toBe(false);
    });

    it('debe rechazar estructuras manipuladas, incompletas o parcialmente válidas', () => {
      // Falta technical
      expect(isValidConsent({ version: 2, timestamp: Date.now(), analytics: true, marketing: false })).toBe(false);
      // technical es falso
      expect(isValidConsent({ version: 2, timestamp: Date.now(), technical: false, analytics: true, marketing: false })).toBe(false);
      // Falta timestamp
      expect(isValidConsent({ version: 2, technical: true, analytics: true, marketing: false })).toBe(false);
      // timestamp no numérico o inválido
      expect(isValidConsent({ version: 2, timestamp: '12345', technical: true, analytics: true, marketing: false })).toBe(false);
      expect(isValidConsent({ version: 2, timestamp: NaN, technical: true, analytics: true, marketing: false })).toBe(false);
      expect(isValidConsent({ version: 2, timestamp: -50, technical: true, analytics: true, marketing: false })).toBe(false);
      expect(isValidConsent({ version: 2, timestamp: Infinity, technical: true, analytics: true, marketing: false })).toBe(false);
      // analytics no booleano
      expect(isValidConsent({ version: 2, timestamp: Date.now(), technical: true, analytics: 'true', marketing: false })).toBe(false);
      // marketing no booleano
      expect(isValidConsent({ version: 2, timestamp: Date.now(), technical: true, analytics: true, marketing: null })).toBe(false);
      // Solo versión y analytics (registro incompleto detectado en Fase 14)
      expect(isValidConsent({ version: 2, analytics: true })).toBe(false);
    });
  });

  describe('Ejecución e interoperabilidad del script inline de <head> (inlineHeadConsentScript)', () => {
    function runInlineScript(storedValue: string | null): {
      dataLayer: unknown[][];
      gtag_enable_tcf_support?: boolean;
    } {
      const simulatedWindow: {
        dataLayer: unknown[][];
        gtag?: (...args: unknown[]) => void;
        gtag_enable_tcf_support?: boolean;
      } = { dataLayer: [] };

      const simulatedLocalStorage: Record<string, string> = {};
      if (storedValue !== null) {
        simulatedLocalStorage[STORAGE_KEY] = storedValue;
      }

      const mockStorage = {
        getItem: (key: string) => simulatedLocalStorage[key] || null,
      };

      // Ejecutar el script inline en el entorno simulado
      const scriptFn = new Function('window', 'localStorage', inlineHeadConsentScript);
      scriptFn(simulatedWindow, mockStorage);

      return simulatedWindow;
    }

    it('debe activar window.gtag_enable_tcf_support = true para interoperabilidad nativa con TCF v2.4', () => {
      const res = runInlineScript(null);
      expect(res.gtag_enable_tcf_support).toBe(true);
    });

    it('debe establecer siempre consent default: denied para todas las categorías', () => {
      const res = runInlineScript(null);
      expect(res.dataLayer.length).toBeGreaterThanOrEqual(1);
      const defaultCall = res.dataLayer[0];
      expect(defaultCall[0]).toBe('consent');
      expect(defaultCall[1]).toBe('default');
      expect(defaultCall[2]).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        wait_for_update: 500,
      });
    });

    it('NO debe emitir consent update cuando no existe registro en storage', () => {
      const res = runInlineScript(null);
      const updateCalls = res.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update');
      expect(updateCalls).toHaveLength(0);
    });

    it('NO debe emitir consent update ante valor legado "accepted"', () => {
      const res = runInlineScript('accepted');
      const updateCalls = res.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update');
      expect(updateCalls).toHaveLength(0);
    });

    it('NO debe emitir consent update ante registros parcialmente válidos o incompletos', () => {
      // Falta technical y timestamp
      const res1 = runInlineScript(JSON.stringify({ version: 2, analytics: true, marketing: false }));
      expect(res1.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update')).toHaveLength(0);

      // technical: false
      const res2 = runInlineScript(JSON.stringify({ version: 2, technical: false, timestamp: 12345, analytics: true, marketing: false }));
      expect(res2.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update')).toHaveLength(0);

      // timestamp string
      const res3 = runInlineScript(JSON.stringify({ version: 2, technical: true, timestamp: '12345', analytics: true, marketing: false }));
      expect(res3.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update')).toHaveLength(0);

      // timestamp <= 0
      const res4 = runInlineScript(JSON.stringify({ version: 2, technical: true, timestamp: -1, analytics: true, marketing: false }));
      expect(res4.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update')).toHaveLength(0);

      // JSON corrupto
      const res5 = runInlineScript('{ malformed json');
      expect(res5.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update')).toHaveLength(0);
    });

    it('inlineHeadConsentScript NUNCA debe emitir consent update desde localStorage (permanecen denegados hasta validar fuente autorizada)', () => {
      const validPayload = {
        version: 2,
        technical: true,
        timestamp: 1730000000000,
        analytics: true,
        marketing: true,
      };
      const res = runInlineScript(JSON.stringify(validPayload));
      const updateCalls = res.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update');
      // Debe haber CERO llamadas a update en <head> para evitar transiciones granted prematuras
      expect(updateCalls).toHaveLength(0);
      // Solo debe existir la llamada a default con todos los flags en denied
      expect(res.dataLayer).toHaveLength(1);
      expect(res.dataLayer[0][0]).toBe('consent');
      expect(res.dataLayer[0][1]).toBe('default');
      expect(res.dataLayer[0][2]).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        wait_for_update: 500,
      });
    });
  });

  describe('Sincronización con Google Consent Mode v2 (syncGoogleConsent)', () => {
    it('syncGoogleConsent debe actualizar el estado de gtag con los flags correspondientes', () => {
      const gtagCalls: unknown[][] = [];
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
        gtagCalls.push(args);
      };

      // Caso 1: Aceptar todo
      syncGoogleConsent(true, true);
      expect(gtagCalls).toHaveLength(1);
      expect(gtagCalls[0][0]).toBe('consent');
      expect(gtagCalls[0][1]).toBe('update');
      expect(gtagCalls[0][2]).toEqual({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
      });

      // Caso 2: Rechazar todo no esencial
      syncGoogleConsent(false, false);
      expect(gtagCalls).toHaveLength(2);
      expect(gtagCalls[1][2]).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });

      // Caso 3: Personalizado (solo analítica)
      syncGoogleConsent(true, false);
      expect(gtagCalls).toHaveLength(3);
      expect(gtagCalls[2][2]).toEqual({
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    });
  });

  describe('Auditoría estática de layout.tsx y script inline de Consent Mode en head', () => {
    it('layout.tsx debe utilizar inlineHeadConsentScript y definir id="google-consent-mode-init"', () => {
      const layoutPath = path.join(process.cwd(), 'app', 'layout.tsx');
      const content = fs.readFileSync(layoutPath, 'utf8');

      expect(content).toContain('id="google-consent-mode-init"');
      expect(content).toContain('inlineHeadConsentScript');
    });

    it('layout.tsx NO debe contener scripts huérfanos con lógica divergente', () => {
      const layoutPath = path.join(process.cwd(), 'app', 'layout.tsx');
      const content = fs.readFileSync(layoutPath, 'utf8');

      // No debe contener lógica escrita a mano que difiera de inlineHeadConsentScript
      expect(content).not.toMatch(/gtag\(\s*['"]consent['"],\s*['"]default['"]/);
    });
  });

  describe('Normativa Legal y Actualización IAB TCF v2.4', () => {
    it('las páginas legales deben reflejar el D.S. N° 016-2024-JUS y derogatoria del D.S. 003-2013-JUS', () => {
      const privacyPath = path.join(process.cwd(), 'app', 'privacidad', 'page.tsx');
      const cookiesPath = path.join(process.cwd(), 'app', 'cookies', 'page.tsx');

      const privacyContent = fs.readFileSync(privacyPath, 'utf8');
      const cookiesContent = fs.readFileSync(cookiesPath, 'utf8');

      // D.S. N° 016-2024-JUS (en vigor el 31 de marzo de 2025)
      expect(privacyContent).toContain('016-2024-JUS');
      expect(privacyContent).toContain('31 de marzo de 2025');
      expect(privacyContent).toContain('003-2013-JUS'); // Mencionado como derogado
      expect(cookiesContent).toContain('016-2024-JUS');
      expect(cookiesContent).toContain('31 de marzo de 2025');
    });

    it('debe reflejar IAB TCF v2.4 como estándar requerido conforme a la normativa vigente', () => {
      const privacyPath = path.join(process.cwd(), 'app', 'privacidad', 'page.tsx');
      const cookiesPath = path.join(process.cwd(), 'app', 'cookies', 'page.tsx');
      const bannerPath = path.join(process.cwd(), 'components', 'CookieBanner.tsx');

      const privacyContent = fs.readFileSync(privacyPath, 'utf8');
      const cookiesContent = fs.readFileSync(cookiesPath, 'utf8');
      const bannerContent = fs.readFileSync(bannerPath, 'utf8');

      expect(privacyContent).toContain('TCF v2.4');
      expect(cookiesContent).toContain('TCF v2.4');
      expect(bannerContent).toContain('TCF v2.4');
    });

    it('las páginas legales deben reflejar fechas actualizadas y eliminar el consentimiento tácito', () => {
      const privacyPath = path.join(process.cwd(), 'app', 'privacidad', 'page.tsx');
      const cookiesPath = path.join(process.cwd(), 'app', 'cookies', 'page.tsx');

      const privacyContent = fs.readFileSync(privacyPath, 'utf8');
      const cookiesContent = fs.readFileSync(cookiesPath, 'utf8');

      // Fechas actualizadas a Noviembre 2026
      expect(privacyContent).toContain('2 de noviembre de 2026');
      expect(cookiesContent).toContain('2 de noviembre de 2026');

      // Ausencia de DoubleClick DART obsoleto
      expect(privacyContent).not.toContain('Cookie de DoubleClick DART');

      // Ausencia de consentimiento tácito por desplazamiento
      expect(cookiesContent).not.toContain('Al continuar navegando por este sitio, se entiende que aceptas');
      expect(cookiesContent).toContain('En Pezcode no asumimos que el mero desplazamiento o la continuidad en la navegación constituyan una autorización tácita');

      // Presencia de botón para abrir preferencias interactivas
      expect(privacyContent).toContain('CookiePreferencesButton');
      expect(cookiesContent).toContain('CookiePreferencesButton');
    });
  });

  describe('Honestidad Editorial (Eliminación de superlativos y claims promocionales no verificados)', () => {
    it('app/layout.tsx no debe tener claims grandilocuentes como "plataforma líder"', () => {
      const layoutPath = path.join(process.cwd(), 'app', 'layout.tsx');
      const content = fs.readFileSync(layoutPath, 'utf8');
      expect(content).not.toMatch(/plataforma líder/i);
    });

    it('app/sobre-nosotros/page.tsx no debe tener "plataforma líder"', () => {
      const aboutPath = path.join(process.cwd(), 'app', 'sobre-nosotros', 'page.tsx');
      const content = fs.readFileSync(aboutPath, 'utf8');
      expect(content).not.toMatch(/plataforma líder/i);
    });

    it('components/OrganizationSchema.tsx no debe tener "Plataforma líder"', () => {
      const schemaPath = path.join(process.cwd(), 'components', 'OrganizationSchema.tsx');
      const content = fs.readFileSync(schemaPath, 'utf8');
      expect(content).not.toMatch(/plataforma líder/i);
    });

    it('las páginas de confianza no prometen revisiones que no existen', () => {
      for (const page of ['seguridad', 'sobre-nosotros', 'faq']) {
        const content = fs.readFileSync(path.join(process.cwd(), 'app', page, 'page.tsx'), 'utf8');
        expect(content, page).not.toMatch(/contenido verificado|revisión por (expertos|profesionales)|Absolutamente/i);
      }
    });

    it('components/PecesExplorer.tsx no debe presentar "enciclopedia ... más completa"', () => {
      const explorerPath = path.join(process.cwd(), 'components', 'PecesExplorer.tsx');
      const content = fs.readFileSync(explorerPath, 'utf8');
      expect(content).not.toMatch(/más\s*<span[^>]*>\s*completa\s*<\/span>/i);
    });
  });

  describe('ads.txt oficial', () => {
    it('ads.txt debe contener exactamente las credenciales oficiales de AdSense', () => {
      const adsTxtPath = path.join(process.cwd(), 'public', 'ads.txt');
      const content = fs.readFileSync(adsTxtPath, 'utf8').trim();

      expect(content).toBe('google.com, pub-3749149522926362, DIRECT, f08c47fec0942fa0');
    });
  });

  describe('Coexistencia con Google CMP e IAB TCF v2.4 (Ajuste Preventivo)', () => {
    beforeEach(() => {
      delete (window as unknown as WindowWithPrivacyExtensions).__tcfapi;
      delete (window as unknown as WindowWithPrivacyExtensions).googlefc;
    });

    it('registerTCFEventListener debe retornar null si window.__tcfapi no está definido', () => {
      const listener = registerTCFEventListener(() => {});
      expect(listener).toBeNull();
    });

    it('registerTCFEventListener debe suscribir correctamente el callback a __tcfapi con versión 2', () => {
      let registeredCmd = '';
      let registeredVersion = 0;
      let callbackFn: unknown = null;

      (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
        registeredCmd = cmd;
        registeredVersion = ver;
        callbackFn = cb;
      };

      const myHandler = () => {};
      const cleanup = registerTCFEventListener(myHandler);

      expect(registeredCmd).toBe('addEventListener');
      expect(registeredVersion).toBe(2);
      expect(typeof callbackFn).toBe('function');
      expect(typeof cleanup).toBe('function');
    });

    it('registerTCFEventListener cleanup debe invocar removeEventListener con el listenerId reportado', () => {
      let removedCmd = '';
      let removedListenerId: unknown = null;

      (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb, param) => {
        if (cmd === 'addEventListener') {
          // Simular que el CMP responde inmediatamente con listenerId: 42
          cb({ listenerId: 42, eventStatus: 'tcloaded', gdprApplies: true }, true);
        } else if (cmd === 'removeEventListener') {
          removedCmd = cmd;
          removedListenerId = param;
        }
      };

      const cleanup = registerTCFEventListener(() => {});
      expect(cleanup).not.toBeNull();
      cleanup?.();

      expect(removedCmd).toBe('removeEventListener');
      expect(removedListenerId).toBe(42);
    });

    it('REGLA CRÍTICA: NO inferir consentimiento ante la mera presencia de __tcfapi o durante cmpuishown', () => {
      const gtagCalls: unknown[][] = [];
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
        gtagCalls.push(args);
      };

      // Si __tcfapi está presente y emite cmpuishown, el usuario aún está decidiendo
      let triggerTcf: ((data: TCFData) => void) | undefined;
      (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
        triggerTcf = (data: TCFData) => cb(data, true);
      };

      registerTCFEventListener((tcData) => {
        // Lógica de CookieBanner: si cmpuishown, no se concede nada
        if (tcData.eventStatus === 'cmpuishown') {
          // señales permanecen denegadas
        }
      });

      // Simular notificación de UI mostrada
      if (triggerTcf) {
        triggerTcf({ eventStatus: 'cmpuishown', gdprApplies: true, listenerId: 1 });
      }

      // Ninguna llamada de actualización debe haber concedido permisos
      expect(gtagCalls).toHaveLength(0);
    });

    it('Obligatoria 1: Propósito 1 aceptado con proveedor Google ausente debe denegar todo (Fail-Closed)', () => {
      const tcDataNoGoogle: TCFData = {
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        purpose: {
          consents: { 1: true, 3: true, 4: true, 7: true },
        },
        vendor: {
          consents: { 1: true }, // Proveedor Google 755 ausente
        },
      };

      const signals = mapTCFToConsentSignals(tcDataNoGoogle);
      expect(signals).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    });

    it('Obligatoria 2: Proveedor Google rechazado (consents[755] = false) debe denegar todas las señales', () => {
      const tcData: TCFData = {
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        purpose: {
          consents: { 1: true, 3: true, 4: true, 7: true },
        },
        vendor: {
          consents: { 755: false },
        },
      };

      const signals = mapTCFToConsentSignals(tcData);
      expect(signals).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    });

    it('Obligatoria 3: Propósitos 3 y 4 rechazados deben denegar ad_personalization', () => {
      const tcData: TCFData = {
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        purpose: {
          consents: { 1: true, 7: true, 3: false, 4: false },
        },
        vendor: {
          consents: { 755: true },
        },
      };

      const signals = mapTCFToConsentSignals(tcData);
      expect(signals).toEqual({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'denied',
      });
    });

    it('Obligatoria 4: Datos TCF incompletos o inválidos deben retornar denegado estricto (Fail-Closed)', () => {
      expect(mapTCFToConsentSignals(null)).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      expect(mapTCFToConsentSignals(undefined)).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      expect(mapTCFToConsentSignals({})).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      // Solo propósito 1 sin vendor
      expect(mapTCFToConsentSignals({ purpose: { consents: { 1: true } } })).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      // Interés legítimo para Propósito 7 sin consentimiento no debe conceder ad_user_data
      const liOnlyTcData: TCFData = {
        purpose: { consents: { 1: true }, legitimateInterests: { 7: true } },
        vendor: { consents: { 755: true } },
      };
      expect(mapTCFToConsentSignals(liOnlyTcData).ad_user_data).toBe('denied');
    });

    it('Propósito 1 y Proveedor 755 otorgados solo conceden storage básico, no personalización ni datos de usuario', () => {
      const tcData: TCFData = {
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        purpose: {
          consents: { 1: true, 3: false, 4: false, 7: false },
        },
        vendor: {
          consents: { 755: true },
        },
      };

      const signals = mapTCFToConsentSignals(tcData);
      expect(signals).toEqual({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    });

    it('Propósitos 1, 3, 4 y 7 con Proveedor Google (755) concede todas las señales', () => {
      const tcData: TCFData = {
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        purpose: {
          consents: { 1: true, 3: true, 4: true, 7: true },
        },
        vendor: {
          consents: { 755: true },
        },
      };

      const signals = mapTCFToConsentSignals(tcData);
      expect(signals).toEqual({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
      });
    });

    it('Rechazo de Propósito 1 deniega estrictamente todas las señales', () => {
      const tcData: TCFData = {
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        purpose: {
          consents: { 1: false, 3: true, 4: true, 7: true },
        },
        vendor: {
          consents: { 755: true },
        },
      };

      const signals = mapTCFToConsentSignals(tcData);
      expect(signals).toEqual({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    });

    it('syncGoogleConsentGranular emite exactamente las señales granulares a window.gtag', () => {
      const gtagCalls: unknown[][] = [];
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
        gtagCalls.push(args);
      };

      syncGoogleConsentGranular({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });

      expect(gtagCalls).toHaveLength(1);
      expect(gtagCalls[0][0]).toBe('consent');
      expect(gtagCalls[0][1]).toBe('update');
      expect(gtagCalls[0][2]).toEqual({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    });

    it('openCookieSettingsOrCMP debe encolar showRevocationMessage si googlefc está presente con callbackQueue', () => {
      const fakeShowRevocation = () => {};
      const queue: Array<() => void> = [];

      (window as unknown as WindowWithPrivacyExtensions).googlefc = {
        showRevocationMessage: fakeShowRevocation,
        callbackQueue: queue,
      };

      openCookieSettingsOrCMP();

      expect(queue).toHaveLength(1);
      expect(queue[0]).toBe(fakeShowRevocation);
    });

    it('openCookieSettingsOrCMP debe disparar pezcode-open-cookie-settings como fallback si googlefc no está disponible', () => {
      let eventDispatched = false;
      const listener = () => {
        eventDispatched = true;
      };
      window.addEventListener('pezcode-open-cookie-settings', listener);

      openCookieSettingsOrCMP();

      expect(eventDispatched).toBe(true);
      window.removeEventListener('pezcode-open-cookie-settings', listener);
    });
  });
});
