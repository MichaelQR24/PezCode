'use client';

import React from 'react';
import { openCookieSettingsOrCMP } from '@/lib/consentValidator';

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
        openCookieSettingsOrCMP();
      }}
      className={className}
      aria-label="Abrir panel de configuración y preferencias de cookies"
    >
      {label}
    </button>
  );
}

