import fs from 'fs';
import path from 'path';
import { describe, it, expect, beforeEach } from 'vitest';
import { syncGoogleConsent, isValidConsent, CookiePreferences } from '@/components/CookieBanner';

describe('Privacidad, Consentimiento y Google Consent Mode v2', () => {
  beforeEach(() => {
    // Reset window mock
    delete (window as unknown as { dataLayer?: unknown[] }).dataLayer;
    delete (window as unknown as { gtag?: unknown }).gtag;
  });

  describe('Función isValidConsent (Validación estricta de esquema v2)', () => {
    it('debe aceptar objetos con esquema v2 estrictamente correcto', () => {
      const validPrefs: CookiePreferences = {
        version: 2,
        timestamp: Date.now(),
        technical: true,
        analytics: true,
        marketing: false,
      };
      expect(isValidConsent(validPrefs)).toBe(true);

      const validDeniedAll: CookiePreferences = {
        version: 2,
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

    it('debe rechazar estructuras manipuladas o con campos de tipo incorrecto', () => {
      // technical falso o ausente
      expect(isValidConsent({ version: 2, timestamp: Date.now(), technical: false, analytics: true, marketing: false })).toBe(false);
      // analytics no booleano
      expect(isValidConsent({ version: 2, timestamp: Date.now(), technical: true, analytics: 'true', marketing: false })).toBe(false);
      // marketing no booleano
      expect(isValidConsent({ version: 2, timestamp: Date.now(), technical: true, analytics: true, marketing: null })).toBe(false);
      // timestamp no numérico
      expect(isValidConsent({ version: 2, timestamp: '12345', technical: true, analytics: true, marketing: false })).toBe(false);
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
    it('layout.tsx debe incluir el script de inicialización por defecto y denegar por defecto', () => {
      const layoutPath = path.join(process.cwd(), 'app', 'layout.tsx');
      const content = fs.readFileSync(layoutPath, 'utf8');

      expect(content).toContain('id="google-consent-mode-init"');
      expect(content).toContain("'analytics_storage': 'denied'");
      expect(content).toContain("'ad_storage': 'denied'");
      expect(content).toContain("'ad_user_data': 'denied'");
      expect(content).toContain("'ad_personalization': 'denied'");
      expect(content).toContain('pezcode-cookie-consent');
    });

    it('layout.tsx NO debe transformar automáticamente rawConsent === "accepted" en permisos concedidos', () => {
      const layoutPath = path.join(process.cwd(), 'app', 'layout.tsx');
      const content = fs.readFileSync(layoutPath, 'utf8');

      // No debe contener la asignación de granted ante 'accepted'
      expect(content).not.toMatch(/if\s*\(\s*rawConsent\s*===\s*['"]accepted['"]\s*\)\s*\{\s*gtag\(\s*['"]consent['"],\s*['"]update['"],\s*\{\s*['"]analytics_storage['"]:\s*['"]granted['"]/);
      expect(content).toContain("rawConsent !== 'accepted'");
      expect(content).toContain('parsed.version === 2');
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
