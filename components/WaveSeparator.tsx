import React from 'react';

interface WaveSeparatorProps {
  position: 'top' | 'bottom';
  className?: string;
  color?: string;
}

/**
 * Separador oceánico multicapa sin costuras (dos ciclos periódicos exactos de 1440px
 * en un viewBox de 2880×120 para que `animate-wave` deslice de 0% a -50% sin saltos
 * ni cortes rectos).
 */
const WaveSeparator = ({ position, className = '', color = '#f8fafc' }: WaveSeparatorProps) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-[0] select-none ${
        position === 'top' ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
        className="relative block w-[200%] h-[56px] sm:h-[72px] md:h-[88px] -mb-px motion-safe:lg:animate-wave"
      >
        {/* Capa posterior: brillo oceánico cian suave */}
        <path
          d="M0,56 C240,18 480,18 720,56 C960,94 1200,94 1440,56 C1680,18 1920,18 2160,56 C2400,94 2640,94 2880,56 L2880,120 L0,120 Z"
          fill="#38bdf8"
          fillOpacity="0.18"
        />
        {/* Capa intermedia: ola translúcida desfasada */}
        <path
          d="M0,70 C180,104 360,104 540,70 C720,36 900,36 1080,70 C1260,104 1440,70 1440,70 C1620,104 1800,104 1980,70 C2160,36 2340,36 2520,70 C2700,104 2880,70 2880,70 L2880,120 L0,120 Z"
          fill={color}
          fillOpacity="0.32"
        />
        {/* Capa frontal: transición limpia y continua al fondo claro */}
        <path
          d="M0,84 C240,48 480,112 720,80 C960,48 1200,112 1440,84 C1680,48 1920,112 2160,80 C2400,48 2640,112 2880,84 L2880,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
};

export default WaveSeparator;
