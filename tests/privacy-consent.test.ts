import fs from 'fs';
import path from 'path';
import { describe, it, expect, beforeEach } from 'vitest';
import { syncGoogleConsent } from '@/components/CookieBanner';

describe('Privacidad, Consentimiento y Google Consent Mode v2', () => {
  beforeEach(() => {
    // Reset window mock
    delete (window as unknown as { dataLayer?: unknown[] }).dataLayer;
    delete (window as unknown as { gtag?: unknown }).gtag;
  });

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

  it('layout.tsx debe incluir el script de inicialización por defecto de Google Consent Mode v2', () => {
    const layoutPath = path.join(process.cwd(), 'app', 'layout.tsx');
    const content = fs.readFileSync(layoutPath, 'utf8');

    expect(content).toContain('id="google-consent-mode-init"');
    expect(content).toContain("'analytics_storage': 'denied'");
    expect(content).toContain("'ad_storage': 'denied'");
    expect(content).toContain("'ad_user_data': 'denied'");
    expect(content).toContain("'ad_personalization': 'denied'");
    expect(content).toContain('pezcode-cookie-consent');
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

  it('ads.txt debe contener exactamente las credenciales oficiales de AdSense', () => {
    const adsTxtPath = path.join(process.cwd(), 'public', 'ads.txt');
    const content = fs.readFileSync(adsTxtPath, 'utf8').trim();

    expect(content).toBe('google.com, pub-3749149522926362, DIRECT, f08c47fec0942fa0');
  });
});
