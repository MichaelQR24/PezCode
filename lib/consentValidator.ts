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
 * adhering strictly to the FAIL-CLOSED security principle and Google's official documentation
 * ("Integrating with the IAB TCF v2" & EU User Consent Policy):
 *
 * 1. analytics_storage:
 *    - Requires Purpose 1 (Device storage) consent.
 *    - Requires Google Vendor (ID 755 in IAB GVL) consent to authorize Google measurement storage.
 * 2. ad_storage:
 *    - Requires Purpose 1 consent.
 *    - Requires Google Vendor (ID 755) consent.
 * 3. ad_user_data:
 *    - Requires Purpose 1 consent.
 *    - Requires Purpose 7 (Measure ad performance) explicit CONSENT (legitimate interest is not accepted as consent).
 *    - Requires Google Vendor (ID 755) consent.
 * 4. ad_personalization:
 *    - Requires Purpose 1 consent.
 *    - Requires Purpose 3 (Create personalised ads profile) consent.
 *    - Requires Purpose 4 (Select personalised ads) consent.
 *    - Requires Google Vendor (ID 755) consent.
 *
 * FAIL-CLOSED INVARIANTS:
 * - If tcData is null, incomplete or invalid, all signals evaluate to 'denied'.
 * - Absence of vendor.consents or missing Google Vendor 755 is treated strictly as DENEGATION (never defaulted to true).
 * - Purpose 1 alone NEVER grants ad_user_data, ad_personalization, nor analytics_storage without Google vendor consent.
 */
export function mapTCFToConsentSignals(tcData: TCFData | null | undefined): GranularConsentSignals {
  const defaultDenied: GranularConsentSignals = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };

  if (!tcData || typeof tcData !== 'object') {
    return defaultDenied;
  }

  // 1. Verificación indispensable de Propósito 1 (Almacenamiento y acceso en el dispositivo)
  const p1 = Boolean(tcData.purpose?.consents?.[1]);
  if (!p1) {
    return defaultDenied;
  }

  // 2. Verificación fail-closed estricta del Proveedor Google (ID 755 en Global Vendor List)
  // La ausencia del objeto vendor.consents o de la clave 755 es DENEGACIÓN (nunca se asume true)
  const googleVendorConsent = Boolean(tcData.vendor?.consents?.[755]);
  if (!googleVendorConsent) {
    return defaultDenied;
  }

  // 3. Propósitos específicos de Publicidad y Medición (Consentimiento estricto)
  // No se confunde consentimiento con interés legítimo
  const p3 = Boolean(tcData.purpose?.consents?.[3]);
  const p4 = Boolean(tcData.purpose?.consents?.[4]);
  const p7Consent = Boolean(tcData.purpose?.consents?.[7]);

  return {
    analytics_storage: 'granted', // Propósito 1 + Proveedor Google 755 consentidos
    ad_storage: 'granted',        // Propósito 1 + Proveedor Google 755 consentidos
    ad_user_data: p7Consent ? 'granted' : 'denied', // Propósito 1 + Propósito 7 consent + Proveedor Google 755
    ad_personalization: (p3 && p4) ? 'granted' : 'denied', // Propósito 1 + P3 + P4 + Proveedor Google 755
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
 * Adheres strictly to the FAIL-CLOSED security principle and single authority architecture:
 *
 * 1. Single Effective Authority Architecture:
 *    - For EEA, UK, and Swiss visitors (gdprApplies: true), Google's native TCF support
 *      (window['gtag_enable_tcf_support'] = true) and the certified IAB TCF CMP (via __tcfapi)
 *      are the SOLE effective authority for advertising signals. PezCode's internal banner
 *      yields immediately to the certified CMP and never emits manual updates from localStorage.
 *    - For visitors confirmed outside the European scope (gdprApplies: false), PezCode's internal
 *      banner acts as the sovereign authority, applying user preferences cleanly.
 *
 * 2. Conservative Undetermined Jurisdiction Handling & Limitations:
 *    - Absence of window.__tcfapi or network delays in CMP injection DO NOT prove that a visitor
 *      is outside the EEA (e.g. adblockers or latency could delay/block __tcfapi).
 *    - Therefore, while jurisdiction remains undetermined, advertising signals ('ad_storage',
 *      'ad_user_data', 'ad_personalization') remain strictly 'denied'.
 *    - Local banner interactions before CMP registration do not grant advertising permissions
 *      incompatibly with TCF.
 *
 * 3. Default Fail-Closed Signals:
 *    - Establishes default 'denied' for all non-essential storage and data signals.
 *    - NEVER emits premature 'granted' updates from localStorage before the governing authority is determined.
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
`;
