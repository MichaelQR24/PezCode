/**
 * PezCode — Consent Validation & Google Consent Mode v2 Harmonization
 *
 * Single Source of Truth for cookie consent validation across:
 * 1. Early inline <head> script (prior to any Google SDK execution)
 * 2. Client-side React CookieBanner component hydration & settings
 * 3. Unit and E2E testing suites
 */

export interface CookiePreferences {
  version: number;
  timestamp: number;
  technical: boolean;
  analytics: boolean;
  marketing: boolean;
}

export const STORAGE_KEY = 'pezcode-cookie-consent';
export const CURRENT_CONSENT_VERSION = 2;

/**
 * Strict validator for persisted cookie preferences.
 * Rejects legacy strings, unversioned structures, incomplete fields or invalid types.
 */
export function isValidConsent(data: unknown): data is CookiePreferences {
  if (!data || typeof data !== 'object') return false;
  const c = data as Record<string, unknown>;
  return (
    c.version === CURRENT_CONSENT_VERSION &&
    c.technical === true &&
    typeof c.timestamp === 'number' &&
    Number.isFinite(c.timestamp) &&
    c.timestamp > 0 &&
    typeof c.analytics === 'boolean' &&
    typeof c.marketing === 'boolean'
  );
}

/**
 * Synchronize Google Consent Mode v2 signals via window.gtag
 */
export function syncGoogleConsent(analytics: boolean, marketing: boolean) {
  if (typeof window === 'undefined') return;

  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };

  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') {
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer?.push(arguments);
    };
  }

  w.gtag('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied',
  });
}

/**
 * Canonical inline script for <head> to initialize Google Consent Mode v2.
 * Mirrors exactly the validation rules of isValidConsent to guarantee zero divergence.
 */
export const inlineHeadConsentScript = `
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  var gtag = window.gtag;
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'wait_for_update': 500
  });
  try {
    var rawConsent = localStorage.getItem('${STORAGE_KEY}');
    if (rawConsent && rawConsent !== 'accepted') {
      var parsed = JSON.parse(rawConsent);
      if (
        parsed &&
        typeof parsed === 'object' &&
        parsed.version === ${CURRENT_CONSENT_VERSION} &&
        parsed.technical === true &&
        typeof parsed.timestamp === 'number' &&
        isFinite(parsed.timestamp) &&
        parsed.timestamp > 0 &&
        typeof parsed.analytics === 'boolean' &&
        typeof parsed.marketing === 'boolean'
      ) {
        gtag('consent', 'update', {
          'analytics_storage': parsed.analytics ? 'granted' : 'denied',
          'ad_storage': parsed.marketing ? 'granted' : 'denied',
          'ad_user_data': parsed.marketing ? 'granted' : 'denied',
          'ad_personalization': parsed.marketing ? 'granted' : 'denied'
        });
      }
    }
  } catch(e) {}
`;
