import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import CookieBanner from '@/components/CookieBanner';
import CookiePreferencesButton from '@/components/CookiePreferencesButton';
import {
  STORAGE_KEY,
  WindowWithPrivacyExtensions,
  TCFApiCallback,
} from '@/lib/consentValidator';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const createLocalStorageMock = () => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
};

describe('Pruebas de Componente: CookieBanner y Coexistencia Preventiva con CMP', () => {
  let mockStorage: ReturnType<typeof createLocalStorageMock>;

  beforeEach(() => {
    vi.useFakeTimers();
    mockStorage = createLocalStorageMock();
    Object.defineProperty(window, 'localStorage', {
      value: mockStorage,
      writable: true,
      configurable: true,
    });
    delete (window as unknown as WindowWithPrivacyExtensions).__tcfapi;
    delete (window as unknown as WindowWithPrivacyExtensions).googlefc;
    delete (window as unknown as { dataLayer?: unknown[] }).dataLayer;
    delete (window as unknown as { gtag?: unknown }).gtag;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('Caso 1: CMP no disponible (fuera de EEE o sin __tcfapi) -> Muestra el banner propio tras la ventana de gracia', () => {
    render(<CookieBanner />);

    // Inmediatamente montado: dentro de la ventana de gracia (0ms), el banner aún no debe mostrarse
    expect(screen.queryByRole('dialog')).toBeNull();

    // Avanzar el temporizador 500ms para superar la ventana de gracia
    act(() => {
      vi.advanceTimersByTime(550);
    });

    // Ahora el banner propio de PezCode debe mostrarse
    expect(screen.getByRole('dialog')).toBeDefined();
    expect(screen.getByText(/Tu privacidad y elección de cookies/i)).toBeDefined();
  });

  it('Caso 2: CMP disponible con GDPR (gdprApplies: true) y cmpuishown -> El banner de PezCode NUNCA se muestra', () => {
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        // Simular que el CMP está mostrando su UI
        cb({ eventStatus: 'cmpuishown', gdprApplies: true, listenerId: 101 }, true);
      }
    };

    render(<CookieBanner />);

    // Avanzar el tiempo más allá de la ventana de gracia
    act(() => {
      vi.advanceTimersByTime(600);
    });

    // PezCode NO debe mostrar su banner porque Google CMP está mostrando el suyo
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('Caso 3A: Carga tardía de la CMP -> Si __tcfapi emite cmpuishown tarde, el banner propio se oculta de inmediato', () => {
    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    // Avanzar 550ms: como no ha habido evento, se muestra el banner propio
    act(() => {
      vi.advanceTimersByTime(550);
    });
    expect(screen.getByRole('dialog')).toBeDefined();

    // Ahora la CMP termina de cargar tarde a los 800ms y emite cmpuishown
    act(() => {
      tcfCallback?.({ eventStatus: 'cmpuishown', gdprApplies: true, listenerId: 102 }, true);
    });

    // El banner de PezCode debe haberse ocultado inmediatamente
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('Caso 3B: CMP que tarda más de 500ms en inyectar __tcfapi -> Sondeo continuo (>500ms) registra listener y evita doble UI', () => {
    // Al renderizar, __tcfapi no existe aún en window
    render(<CookieBanner />);

    // A los 550ms, como no hay CMP, el banner local se muestra provisionalmente
    act(() => {
      vi.advanceTimersByTime(550);
    });
    expect(screen.getByRole('dialog')).toBeDefined();

    // A los 1000ms, el script de la CMP se inyecta en window
    let lateTcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        lateTcfCallback = cb;
      }
    };

    // Avanzar 100ms para permitir que el siguiente tick del sondeo registre el listener
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(lateTcfCallback).not.toBeNull();

    // La CMP emite tcloaded con gdprApplies: true
    act(() => {
      lateTcfCallback?.({ eventStatus: 'tcloaded', gdprApplies: true, listenerId: 1022 }, true);
    });

    // El banner de PezCode se disipa inmediatamente evitando la doble interfaz
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('Caso 4A: Decisión en CMP con Propósitos 1, 3 y 4 (sin 7) y Proveedor 755 -> ad_personalization concedido, pero ad_user_data denegado', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    // El usuario interactúa en la CMP y acepta Propósito 1, 3 y 4 con Proveedor 755 (omitiendo Propósito 7)
    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: {
            consents: { 1: true, 3: true, 4: true },
          },
          vendor: {
            consents: { 755: true },
          },
          listenerId: 103,
        },
        true
      );
    });

    expect(screen.queryByRole('dialog')).toBeNull();

    const consentUpdate = gtagCalls.find(call => call[0] === 'consent' && call[1] === 'update');
    expect(consentUpdate).toBeDefined();
    expect(consentUpdate?.[2]).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'denied', // Falta Propósito 7
      ad_personalization: 'granted',
    });
  });

  it('Caso 4B: Decisión en CMP con Propósitos 1, 3, 4 y 7 -> Todas las señales concedidas', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: {
            consents: { 1: true, 3: true, 4: true, 7: true },
          },
          vendor: {
            consents: { 755: true },
          },
          listenerId: 1032,
        },
        true
      );
    });

    expect(screen.queryByRole('dialog')).toBeNull();

    const consentUpdate = gtagCalls.find(call => call[0] === 'consent' && call[1] === 'update');
    expect(consentUpdate).toBeDefined();
    expect(consentUpdate?.[2]).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    });
  });

  it('Caso 4C: Decisión en CMP con Propósito 1 y Proveedor 755 únicamente -> NO otorga ad_user_data ni ad_personalization', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: {
            consents: { 1: true },
          },
          vendor: {
            consents: { 755: true },
          },
          listenerId: 1033,
        },
        true
      );
    });

    expect(screen.queryByRole('dialog')).toBeNull();

    const consentUpdate = gtagCalls.find(call => call[0] === 'consent' && call[1] === 'update');
    expect(consentUpdate).toBeDefined();
    expect(consentUpdate?.[2]).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  });

  it('Caso 5: Rechazo en CMP (useractioncomplete) con Propósito 1 denegado -> Mantiene Consent Mode denegado', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    // El usuario rechaza en la CMP
    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: {
            consents: { 1: false, 3: false, 4: false },
          },
          listenerId: 104,
        },
        true
      );
    });

    expect(screen.queryByRole('dialog')).toBeNull();

    // Debe haberse emitido syncGoogleConsent con denied
    const consentUpdate = gtagCalls.find(call => call[0] === 'consent' && call[1] === 'update');
    expect(consentUpdate).toBeDefined();
    expect(consentUpdate?.[2]).toEqual({
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  });

  it('Caso 6: Interacción directa en banner propio cuando no hay CMP (Aceptar todo)', () => {
    render(<CookieBanner />);

    act(() => {
      vi.advanceTimersByTime(550);
    });

    const acceptButton = screen.getByRole('button', { name: /Aceptar todo/i });
    act(() => {
      fireEvent.click(acceptButton);
    });

    // Se oculta el banner
    expect(screen.queryByRole('dialog')).toBeNull();

    // Se guardó en localStorage con esquema v2 válido
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    expect(saved.version).toBe(2);
    expect(saved.technical).toBe(true);
    expect(saved.analytics).toBe(true);
    expect(saved.marketing).toBe(true);
  });

  it('Caso 7: Revocación / Preferencias: CookiePreferencesButton delega en googlefc si está presente', () => {
    const fakeShowRevocation = vi.fn();
    const queue: Array<() => void> = [];

    (window as unknown as WindowWithPrivacyExtensions).googlefc = {
      showRevocationMessage: fakeShowRevocation,
      callbackQueue: queue,
    };

    render(<CookiePreferencesButton />);

    const button = screen.getByRole('button', { name: /Preferencias de Cookies/i });
    act(() => {
      fireEvent.click(button);
    });

    // Comprobar que encoló el mensaje de revocación de Google CMP
    expect(queue).toHaveLength(1);
    expect(queue[0]).toBe(fakeShowRevocation);
  });

  it('Caso 8: Defensa en profundidad: cuando la CMP está a cargo, openListener prioriza la CMP oficial', () => {
    const fakeShowRevocation = vi.fn();
    const queue: Array<() => void> = [];

    (window as unknown as WindowWithPrivacyExtensions).googlefc = {
      showRevocationMessage: fakeShowRevocation,
      callbackQueue: queue,
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    // Simular que el usuario es del EEE
    act(() => {
      tcfCallback?.({ eventStatus: 'cmpuishown', gdprApplies: true, listenerId: 105 }, true);
    });

    // Disparar evento de apertura de preferencias
    act(() => {
      window.dispatchEvent(new CustomEvent('pezcode-open-cookie-settings'));
    });

    // Se debe haber encolado la revocación oficial de Google CMP y NO mostrarse el modal local
    expect(queue).toHaveLength(1);
    expect(queue[0]).toBe(fakeShowRevocation);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('Caso 9: Preferencias antiguas en localStorage NO sobrescriben la decisión de Google CMP para visitantes del EEE', () => {
    // 1. Simular que el usuario tenía una decisión anterior guardada localmente (e.g. aceptó todo en el pasado)
    mockStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 2,
        timestamp: Date.now() - 10000,
        technical: true,
        analytics: true,
        marketing: true,
      })
    );

    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    // 2. Google CMP toma control para este visitante europeo (gdprApplies: true) y el usuario rechaza cookies en la CMP
    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: {
            consents: { 1: false, 3: false, 4: false, 7: false },
          },
          listenerId: 109,
        },
        true
      );
    });

    // 3. El banner local NO se muestra
    expect(screen.queryByRole('dialog')).toBeNull();

    // 4. Consent Mode v2 debe reflejar la decisión soberana de la CMP (estrictamente denegado),
    // sin que el localStorage antiguo pueda sobrescribirla
    const lastUpdate = [...gtagCalls].reverse().find(c => c[0] === 'consent' && c[1] === 'update');
    expect(lastUpdate).toBeDefined();
    expect(lastUpdate?.[2]).toEqual({
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  });

  it('Caso 10: Ausencia total de actualizaciones granted no autorizadas antes de una elección válida', () => {
    // 1. Simular preferencias locales previas con marketing: true
    mockStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 2,
        timestamp: Date.now() - 5000,
        technical: true,
        analytics: true,
        marketing: true,
      })
    );

    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    // 2. Inmediatamente en el montaje: NO debe haberse emitido ningún update a granted
    const grantedCallsAtMount = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return p.analytics_storage === 'granted' || p.ad_storage === 'granted';
      }
      return false;
    });
    expect(grantedCallsAtMount).toHaveLength(0);

    // 3. Durante el sondeo (e.g. a los 400ms): NO debe emitirse ningún update a granted
    act(() => {
      vi.advanceTimersByTime(400);
    });
    const grantedCallsDuringWait = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return p.analytics_storage === 'granted' || p.ad_storage === 'granted';
      }
      return false;
    });
    expect(grantedCallsDuringWait).toHaveLength(0);

    // 4. A los 800ms, la CMP responde con rechazo en EEE
    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: { consents: { 1: false } },
          listenerId: 110,
        },
        true
      );
    });

    // En ningún momento de la sesión se emitió un estado granted espurio o anticipado
    const allGrantedUpdates = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return p.analytics_storage === 'granted' || p.ad_storage === 'granted';
      }
      return false;
    });
    expect(allGrantedUpdates).toHaveLength(0);
  });

  it('Caso 11: Revocación en CMP y recarga -> La sesión permanece denegada sin resurrección de permisos', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    const { unmount } = render(<CookieBanner />);

    // 1. Usuario revoca consentimientos en la CMP
    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: { consents: { 1: false, 3: false, 4: false, 7: false } },
          listenerId: 111,
        },
        true
      );
    });

    unmount();

    // 2. Simular recarga de página: nuevo montaje de componente
    const reloadCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      reloadCalls.push(args);
    };

    render(<CookieBanner />);

    // En el nuevo montaje, no debe emitirse ningún update a granted
    const reloadGranted = reloadCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return p.analytics_storage === 'granted' || p.ad_storage === 'granted';
      }
      return false;
    });
    expect(reloadGranted).toHaveLength(0);
  });

  it('Caso 12: CMP no disponible (gestión conservadora fail-closed) -> Permanece denegado sin elevación no autorizada', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    render(<CookieBanner />);

    // Avanzar tiempo sin que exista CMP en window
    act(() => {
      vi.advanceTimersByTime(600);
    });

    // Se muestra el banner solicitando elección explícita
    expect(screen.getByRole('dialog')).toBeDefined();

    // Sin acción del usuario, NO se debe haber emitido ningún granted
    const grantedCalls = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return p.analytics_storage === 'granted' || p.ad_storage === 'granted';
      }
      return false;
    });
    expect(grantedCalls).toHaveLength(0);
  });

  it('Caso 13: Interoperabilidad: Visitante fuera del EEE (gdprApplies: false) restaura preferencias locales legítimas', () => {
    // 1. Visitante fuera de Europa tenía guardado consentimiento de solo analítica
    mockStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 2,
        timestamp: Date.now() - 5000,
        technical: true,
        analytics: true,
        marketing: false,
      })
    );

    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let tcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        tcfCallback = cb;
      }
    };

    render(<CookieBanner />);

    // 2. La API TCF confirma que el RGPD NO aplica a este visitante
    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'tcloaded',
          gdprApplies: false,
          listenerId: 113,
        },
        true
      );
    });

    // 3. Como está confirmado fuera de la CMP europea, se restauran sus preferencias locales legítimas
    expect(screen.queryByRole('dialog')).toBeNull();

    const consentUpdate = gtagCalls.find(c => c[0] === 'consent' && c[1] === 'update');
    expect(consentUpdate).toBeDefined();
    expect(consentUpdate?.[2]).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  });

  it('Caso 14: Prueba temporal detallada (t=0 a t=900ms) -> Jamás existe actualización granted basada en consentimiento local antiguo', () => {
    // t=0: preferencias locales antiguas con marketing y analítica permitidos
    mockStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 2,
        timestamp: Date.now() - 86400000,
        technical: true,
        analytics: true,
        marketing: true,
      })
    );

    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    let lateTcfCallback: TCFApiCallback | null = null;

    render(<CookieBanner />);

    // t=0: Al montar, no debe existir ningún update a granted
    const grantedAtT0 = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return p.analytics_storage === 'granted' || p.ad_storage === 'granted';
      }
      return false;
    });
    expect(grantedAtT0).toHaveLength(0);

    // t=500ms: CMP no disponible aún. Avanzar hasta t=550ms.
    // REGLA CRÍTICA: La expiración de la ventana de gracia de UI NO debe restaurar permisos granted.
    act(() => {
      vi.advanceTimersByTime(550);
    });

    const grantedAtT500 = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return (
          p.analytics_storage === 'granted' ||
          p.ad_storage === 'granted' ||
          p.ad_user_data === 'granted' ||
          p.ad_personalization === 'granted'
        );
      }
      return false;
    });
    expect(grantedAtT500).toHaveLength(0);

    // t=800ms: CMP europea se inyecta en window e inicializa su listener con gdprApplies: true
    act(() => {
      vi.advanceTimersByTime(250);
    });

    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        lateTcfCallback = cb;
      }
    };

    // Dar un ciclo de sondeo (50ms) para que CookieBanner capture el __tcfapi tardío
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(lateTcfCallback).not.toBeNull();

    // La CMP europea emite cmpuishown
    act(() => {
      lateTcfCallback?.({ eventStatus: 'cmpuishown', gdprApplies: true, listenerId: 114 }, true);
    });

    // t=900ms: El usuario rechaza la publicidad en la CMP europea
    act(() => {
      vi.advanceTimersByTime(50);
      lateTcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: {
            consents: { 1: false, 3: false, 4: false, 7: false },
          },
          listenerId: 114,
        },
        true
      );
    });

    // Verificación final del ciclo de vida completo:
    // JAMÁS debe haber existido una actualización ad_storage, ad_user_data o ad_personalization
    // a 'granted' basada únicamente en el consentimiento local antiguo.
    const allAdGrantedUpdates = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return (
          p.ad_storage === 'granted' ||
          p.ad_user_data === 'granted' ||
          p.ad_personalization === 'granted'
        );
      }
      return false;
    });
    expect(allAdGrantedUpdates).toHaveLength(0);
  });

  it('Caso 15: Usuario pulsa «Aceptar todo» en banner local antes de CMP europea -> CERO granted publicitarios en todo el historial', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    render(<CookieBanner />);

    // t=0: Al montar, verificar que no existe ninguna llamada con granted publicitario
    const checkNoAdGranted = () => {
      return gtagCalls.filter(c => {
        if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
          const p = c[2] as Record<string, string>;
          return (
            p.ad_storage === 'granted' ||
            p.ad_user_data === 'granted' ||
            p.ad_personalization === 'granted'
          );
        }
        return false;
      });
    };

    expect(checkNoAdGranted()).toHaveLength(0);

    // t=500ms: CMP no disponible, aparece el banner local provisionalmente
    act(() => {
      vi.advanceTimersByTime(550);
    });
    expect(screen.getByRole('dialog')).toBeDefined();
    expect(checkNoAdGranted()).toHaveLength(0);

    // t=600ms: Usuario pulsa «Aceptar todo» en el banner local
    act(() => {
      vi.advanceTimersByTime(50);
    });
    const acceptBtn = screen.getByRole('button', { name: /Aceptar todo/i });
    act(() => {
      fireEvent.click(acceptBtn);
    });

    // El banner local se cierra de inmediato
    expect(screen.queryByRole('dialog')).toBeNull();

    // REQUISITO ESTRICTO: En t=600ms, la jurisdicción es 'undetermined'.
    // En cada instante, y en el historial completo de gtag, JAMÁS debe emitirse 'granted' publicitario
    expect(checkNoAdGranted()).toHaveLength(0);

    // t=800ms: La CMP europea aparece e inyecta __tcfapi con gdprApplies: true
    let lateTcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        lateTcfCallback = cb;
      }
    };
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(lateTcfCallback).not.toBeNull();

    // La CMP europea emite cmpuishown
    act(() => {
      lateTcfCallback?.({ eventStatus: 'cmpuishown', gdprApplies: true, listenerId: 115 }, true);
    });

    // En t=800ms tras la aparición de la CMP: continúa habiendo 0 granted publicitarios
    expect(checkNoAdGranted()).toHaveLength(0);

    // t=900ms: El usuario rechaza la publicidad en la CMP europea
    act(() => {
      vi.advanceTimersByTime(100);
      lateTcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: { consents: { 1: false, 3: false, 4: false, 7: false } },
          listenerId: 115,
        },
        true
      );
    });

    // VERIFICACIÓN DEL HISTORIAL COMPLETO:
    // En ningún instante del flujo completo de llamadas a gtag existió jamás ningún granted publicitario
    expect(checkNoAdGranted()).toHaveLength(0);

    // Y el estado final de la sesión refleja estrictamente el rechazo de la CMP
    const finalUpdate = [...gtagCalls].reverse().find(c => c[0] === 'consent' && c[1] === 'update');
    expect(finalUpdate).toBeDefined();
    expect(finalUpdate?.[2]).toEqual({
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  });

  it('Caso 16: Usuario pulsa «Aceptar todo» en banner local y luego se confirma tráfico fuera del EEE (gdprApplies: false) -> Se aplican preferencias sin colisión', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    render(<CookieBanner />);

    // Mostrar banner a los 550ms
    act(() => {
      vi.advanceTimersByTime(550);
    });

    // Usuario pulsa Aceptar todo a los 600ms (jurisdicción indeterminada)
    const acceptBtn = screen.getByRole('button', { name: /Aceptar todo/i });
    act(() => {
      fireEvent.click(acceptBtn);
    });
    expect(screen.queryByRole('dialog')).toBeNull();

    // A los 600ms, no debe haberse emitido granted todavía
    const adGrantedAt600 = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return p.ad_storage === 'granted';
      }
      return false;
    });
    expect(adGrantedAt600).toHaveLength(0);

    // A los 800ms, la API TCF confirma que el usuario está fuera de Europa (gdprApplies: false)
    let lateTcfCallback: TCFApiCallback | null = null;
    (window as unknown as WindowWithPrivacyExtensions).__tcfapi = (cmd, ver, cb) => {
      if (cmd === 'addEventListener') {
        lateTcfCallback = cb;
      }
    };
    act(() => {
      vi.advanceTimersByTime(200);
    });

    act(() => {
      lateTcfCallback?.({ eventStatus: 'tcloaded', gdprApplies: false, listenerId: 116 }, true);
    });

    // Ahora que la jurisdicción fuera del EEE fue confirmada legítimamente por la CMP, se aplican las preferencias
    const lastUpdate = [...gtagCalls].reverse().find(c => c[0] === 'consent' && c[1] === 'update');
    expect(lastUpdate).toBeDefined();
    expect(lastUpdate?.[2]).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    });
  });

  it('Caso 17: CMP indefinidamente no disponible -> El estado pasa a unavailable sin convertirse en non_eea y mantiene fail-closed', () => {
    const gtagCalls: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => {
      gtagCalls.push(args);
    };

    render(<CookieBanner />);

    // t=550ms: Aparece el banner local
    act(() => {
      vi.advanceTimersByTime(550);
    });
    expect(screen.getByRole('dialog')).toBeDefined();

    // t=600ms: El usuario pulsa Aceptar todo
    const acceptBtn = screen.getByRole('button', { name: /Aceptar todo/i });
    act(() => {
      fireEvent.click(acceptBtn);
    });
    expect(screen.queryByRole('dialog')).toBeNull();

    // Avanzar más allá de la ventana completa de sondeo (5000ms)
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    // REGLA CRÍTICA: La ausencia de CMP NO convierte automáticamente el estado en non_eea.
    // En ningún momento se debe haber emitido 'granted' para permisos publicitarios
    const adGrantedCalls = gtagCalls.filter(c => {
      if (c[0] === 'consent' && c[1] === 'update' && typeof c[2] === 'object' && c[2] !== null) {
        const p = c[2] as Record<string, string>;
        return (
          p.ad_storage === 'granted' ||
          p.ad_user_data === 'granted' ||
          p.ad_personalization === 'granted'
        );
      }
      return false;
    });
    expect(adGrantedCalls).toHaveLength(0);
  });
});
