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

export type ConsentSignalValue = 'granted' | 'denied';

export interface GranularConsentSignals {
  analytics_storage: ConsentSignalValue;
  ad_storage: ConsentSignalValue;
  ad_user_data: ConsentSignalValue;
  ad_personalization: ConsentSignalValue;
}

/**
 * Maps IAB TCF v2.4 tcData into Google Consent Mode v2 granular signals
 * strictly per Google's official documentation ("Integrating with the IAB TCF v2"):
 *
 * 1. analytics_storage:
 *    - Requires Purpose 1 (Device storage) consent.
 * 2. ad_storage:
 *    - Requires Purpose 1 consent.
 *    - Requires Google Vendor (ID 755) consent (when vendor consents are present).
 * 3. ad_user_data:
 *    - Requires Purpose 1 consent.
 *    - Requires Purpose 7 (Measure ad performance) consent or legitimate interest.
 *    - Requires Google Vendor (ID 755) consent or legitimate interest.
 * 4. ad_personalization:
 *    - Requires Purpose 1 consent.
 *    - Requires Purpose 3 (Create personalised ads profile) consent.
 *    - Requires Purpose 4 (Select personalised ads) consent.
 *    - Requires Google Vendor (ID 755) consent.
 *
 * CRITICAL RULE: Purpose 1 alone NEVER grants ad_user_data or ad_personalization.
 */
export function mapTCFToConsentSignals(tcData: TCFData): GranularConsentSignals {
  const p1 = Boolean(tcData.purpose?.consents?.[1]);

  // Si no se otorga Propósito 1 (Almacenamiento y acceso en el dispositivo),
  // ninguna señal de almacenamiento, analítica o publicidad puede concederse.
  if (!p1) {
    return {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    };
  }

  // Verificación del Proveedor Google (ID 755 en Global Vendor List de IAB)
  const hasVendorConsents = Boolean(tcData.vendor && typeof tcData.vendor.consents === 'object');
  const hasVendorLI = Boolean(tcData.vendor && typeof tcData.vendor.legitimateInterests === 'object');

  const googleVendorConsent = hasVendorConsents ? Boolean(tcData.vendor?.consents?.[755]) : true;
  const googleVendorLI = hasVendorLI ? Boolean(tcData.vendor?.legitimateInterests?.[755]) : false;
  const googleVendorAllowedForUserData = hasVendorConsents ? (googleVendorConsent || googleVendorLI) : true;

  // Propósitos de Publicidad y Medición
  const p3 = Boolean(tcData.purpose?.consents?.[3]);
  const p4 = Boolean(tcData.purpose?.consents?.[4]);
  const p7Consent = Boolean(tcData.purpose?.consents?.[7]);
  const p7LI = Boolean(tcData.purpose?.legitimateInterests?.[7]);
  const p7 = p7Consent || p7LI;

  return {
    analytics_storage: 'granted',
    ad_storage: googleVendorConsent ? 'granted' : 'denied',
    ad_user_data: (googleVendorAllowedForUserData && p7) ? 'granted' : 'denied',
    ad_personalization: (googleVendorConsent && p3 && p4) ? 'granted' : 'denied',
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
 * Synchronize Google Consent Mode v2 granular signals via window.gtag
 */
export function syncGoogleConsentGranular(signals: GranularConsentSignals): void {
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
    analytics_storage: signals.analytics_storage,
    ad_storage: signals.ad_storage,
    ad_user_data: signals.ad_user_data,
    ad_personalization: signals.ad_personalization,
  });
}

/**
 * Synchronize Google Consent Mode v2 signals via window.gtag (binary analytics/marketing convenience helper)
 */
export function syncGoogleConsent(analytics: boolean, marketing: boolean): void {
  syncGoogleConsentGranular({
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied',
  });
}

/**
 * Canonical inline script for <head> to initialize Google Consent Mode v2 and IAB TCF support.
 * Mirrors exactly the validation rules of isValidConsent to guarantee zero divergence.
 * Declares window['gtag_enable_tcf_support'] = true before any tag initialization to ensure
 * Google tags natively recognize IAB TCF signals.
 */
export const inlineHeadConsentScript = `
  window['gtag_enable_tcf_support'] = true;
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
