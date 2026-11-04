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

  it('Caso 3: Carga tardía de la CMP -> Si __tcfapi emite cmpuishown tarde, el banner propio se oculta de inmediato', () => {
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

  it('Caso 4: Decisión de consentimiento en CMP (useractioncomplete) con Propósito 1 otorgado -> Sincroniza Consent Mode', () => {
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

    // El usuario interactúa en la CMP y acepta Propósito 1 (Storage) y Propósitos 3 y 4 (Publicidad)
    act(() => {
      tcfCallback?.(
        {
          eventStatus: 'useractioncomplete',
          gdprApplies: true,
          purpose: {
            consents: { 1: true, 3: true, 4: true },
          },
          listenerId: 103,
        },
        true
      );
    });

    // Banner propio debe permanecer oculto
    expect(screen.queryByRole('dialog')).toBeNull();

    // Debe haberse emitido syncGoogleConsent con granted
    const consentUpdate = gtagCalls.find(call => call[0] === 'consent' && call[1] === 'update');
    expect(consentUpdate).toBeDefined();
    expect(consentUpdate?.[2]).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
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
});
