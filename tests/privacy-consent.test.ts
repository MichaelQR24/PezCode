import fs from 'fs';
import path from 'path';
import { describe, it, expect, beforeEach } from 'vitest';
import {
  syncGoogleConsent,
  isValidConsent,
  CookiePreferences,
  STORAGE_KEY,
  CURRENT_CONSENT_VERSION,
  inlineHeadConsentScript,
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
    function runInlineScript(storedValue: string | null): { dataLayer: unknown[][] } {
      const simulatedWindow: {
        dataLayer: unknown[][];
        gtag?: (...args: unknown[]) => void;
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

    it('SÍ debe emitir consent update únicamente ante un registro v2 estrictamente válido', () => {
      const validPayload = {
        version: 2,
        technical: true,
        timestamp: 1730000000000,
        analytics: true,
        marketing: false,
      };
      const res = runInlineScript(JSON.stringify(validPayload));
      const updateCalls = res.dataLayer.filter(c => c[0] === 'consent' && c[1] === 'update');
      expect(updateCalls).toHaveLength(1);
      expect(updateCalls[0][2]).toEqual({
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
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

  describe('Normativa Legal y Actualización IAB TCF v2.3', () => {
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

    it('debe reflejar IAB TCF v2.3 como estándar requerido a partir de marzo de 2026', () => {
      const privacyPath = path.join(process.cwd(), 'app', 'privacidad', 'page.tsx');
      const cookiesPath = path.join(process.cwd(), 'app', 'cookies', 'page.tsx');
      const bannerPath = path.join(process.cwd(), 'components', 'CookieBanner.tsx');

      const privacyContent = fs.readFileSync(privacyPath, 'utf8');
      const cookiesContent = fs.readFileSync(cookiesPath, 'utf8');
      const bannerContent = fs.readFileSync(bannerPath, 'utf8');

      expect(privacyContent).toContain('TCF v2.3');
      expect(cookiesContent).toContain('TCF v2.3');
      expect(bannerContent).toContain('TCF v2.3');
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

    it('app/buscador/BuscadorContent.tsx no debe afirmar "base de datos más completa"', () => {
      const buscadorPath = path.join(process.cwd(), 'app', 'buscador', 'BuscadorContent.tsx');
      const content = fs.readFileSync(buscadorPath, 'utf8');
      expect(content).not.toMatch(/más completa/i);
    });

    it('app/atlas/AtlasGrid.tsx no debe presentar "enciclopedia ... más completa"', () => {
      const atlasGridPath = path.join(process.cwd(), 'app', 'atlas', 'AtlasGrid.tsx');
      const content = fs.readFileSync(atlasGridPath, 'utf8');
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
});
