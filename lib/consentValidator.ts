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
 * IAB Europe Transparency and Consent Framework (TCF v2.2 / v2.4) types
 */
export interface TCFData {
  tcString?: string;
  listenerId?: number;
  eventStatus?: 'tcloaded' | 'cmpuishown' | 'useractioncomplete';
  cmpStatus?: 'stub' | 'loading' | 'loaded' | 'error';
  gdprApplies?: boolean;
  purpose?: {
    consents?: Record<number, boolean>;
    legitimateInterests?: Record<number, boolean>;
  };
  vendor?: {
    consents?: Record<number, boolean>;
    legitimateInterests?: Record<number, boolean>;
  };
}

export type TCFApiCommand = 'addEventListener' | 'removeEventListener' | 'getTCData' | 'ping';
export type TCFApiCallback = (tcData: TCFData | null, success: boolean) => void;

export interface WindowWithPrivacyExtensions {
  __tcfapi?: (
    command: TCFApiCommand,
    version: number,
    cb: TCFApiCallback,
    param?: unknown
  ) => void;
  googlefc?: {
    callbackQueue?: Array<() => void>;
    showRevocationMessage?: () => void;
  };
}

/**
 * Register an event listener on IAB TCF API (window.__tcfapi) if present.
 * Returns a cleanup unsubscribe function if successfully registered, or null if __tcfapi is unavailable.
 */
export function registerTCFEventListener(
  onTCFEvent: (tcData: TCFData) => void
): (() => void) | null {
  if (typeof window === 'undefined') return null;

  const w = window as unknown as WindowWithPrivacyExtensions;
  if (typeof w.__tcfapi !== 'function') return null;

  let registeredListenerId: number | undefined;

  const callback: TCFApiCallback = (tcData, success) => {
    if (success && tcData) {
      if (typeof tcData.listenerId === 'number') {
        registeredListenerId = tcData.listenerId;
      }
      onTCFEvent(tcData);
    }
  };

  try {
    w.__tcfapi('addEventListener', 2, callback);
  } catch {
    return null;
  }

  return () => {
    if (
      typeof registeredListenerId === 'number' &&
      typeof w.__tcfapi === 'function'
    ) {
      try {
        w.__tcfapi('removeEventListener', 2, () => {}, registeredListenerId);
      } catch {
        // Safe no-op cleanup
      }
    }
  };
}

/**
 * Triggers cookie settings or consent revocation UI.
 * If Google Privacy & Messaging (googlefc) is available (e.g. for EEA visitors managed by Google CMP),
 * opens the official revocation message; otherwise dispatches the internal PezCode settings event.
 */
export function openCookieSettingsOrCMP(): void {
  if (typeof window === 'undefined') return;

  const w = window as unknown as WindowWithPrivacyExtensions;

  if (w.googlefc && typeof w.googlefc.showRevocationMessage === 'function') {
    if (Array.isArray(w.googlefc.callbackQueue)) {
      w.googlefc.callbackQueue.push(w.googlefc.showRevocationMessage);
    } else {
      w.googlefc.showRevocationMessage();
    }
    return;
  }

  window.dispatchEvent(new CustomEvent('pezcode-open-cookie-settings'));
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
