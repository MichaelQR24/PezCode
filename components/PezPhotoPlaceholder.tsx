import React from 'react';

interface PezPhotoPlaceholderProps {
  label?: string;
  speciesName: string;
  variant?: 0 | 1 | 2;
  aspectClass?: string;
  compact?: boolean;
}

const VARIANT_BG: Record<0 | 1 | 2, string> = {
  0: 'bg-[radial-gradient(ellipse_at_30%_30%,#1e6578,#102d45_55%,#0a1c34)]',
  1: 'bg-[radial-gradient(ellipse_at_70%_25%,#315c66,#18394c_56%,#101f35)]',
  2: 'bg-[radial-gradient(ellipse_at_30%_20%,#31536e,#132d4d_57%,#101f35)]',
};

export default function PezPhotoPlaceholder({
  label = 'Fotografía pendiente',
  speciesName,
  variant = 0,
  aspectClass = 'aspect-[16/10]',
  compact = false,
}: PezPhotoPlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center text-cyan-200/80 select-none ${aspectClass} ${VARIANT_BG[variant]}`}
      role="img"
      aria-label={`${speciesName} — ${label}`}
    >
      {/* Anillos acuáticos sutiles del prototipo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -bottom-20 w-40 h-40 rounded-full border border-cyan-200/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-28 w-56 h-56 rounded-full border border-cyan-200/10"
      />

      <svg
        viewBox="0 0 24 24"
        className={compact ? 'w-9 h-9 opacity-65' : 'w-[38%] h-[52%] opacity-70'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12c-2-4-5.5-6-9-5-2 .5-3.5 2-5 3L2 7v10l3-3c1.5 1 3 2.5 5 3 3.5 1 7-1 9-5Z" />
        <circle cx="15" cy="11" r="0.9" fill="currentColor" />
        <path d="m9 7 2-3 3 3m-5 10 2 3 3-3" />
      </svg>

      {!compact && (
        <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold bg-[#071b2f]/80 border border-cyan-200/20 rounded-md px-2 py-0.5 text-cyan-100/90 backdrop-blur-xs">
          {label}
        </span>
      )}
    </div>
  );
}
