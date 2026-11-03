'use client';

import React from 'react';

interface CookiePreferencesButtonProps {
  className?: string;
  label?: string;
}

export default function CookiePreferencesButton({
  className = "hover:text-blue-400 transition-colors cursor-pointer text-left",
  label = "Preferencias de Cookies"
}: CookiePreferencesButtonProps) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('pezcode-open-cookie-settings'));
        }
      }}
      className={className}
      aria-label="Abrir panel de configuración y preferencias de cookies"
    >
      {label}
    </button>
  );
}

