'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  DEFAULT_FILL_PERCENT,
  MAX_FILL_PERCENT,
  MIN_FILL_PERCENT,
  calculateHeroAquariumVolume,
  convertDimensionValue,
  formatVolumeNumber,
  type LengthUnit,
  type TankDiagramProportions,
} from '@/lib/volumeCalculator';
import { buildPecesVolumeHref, saveTransferredVolume } from '@/lib/volumeTransfer';

interface TankDiagramProps {
  proportions: TankDiagramProportions;
  lengthLabel: string;
  widthLabel: string;
  heightLabel: string;
  fillPercent: number;
  isValid: boolean;
}

function InteractiveTankDiagram({
  proportions,
  lengthLabel,
  widthLabel,
  heightLabel,
  fillPercent,
  isValid,
}: TankDiagramProps) {
  // Geometría proporcionada dentro de viewBox 360 × 236 con márgenes generosos para cotas
  const frontWidth = 112 + proportions.widthRatio * 74; // ~145..186
  const frontHeight = 64 + proportions.heightRatio * 56; // ~86..120
  const depthX = 22 + proportions.depthRatio * 28; // ~32..50
  const depthY = 14 + proportions.depthRatio * 18; // ~20..32

  const totalWidth = frontWidth + depthX;
  const totalHeight = frontHeight + depthY;

  const frontLeft = (360 - totalWidth) / 2 - 4;
  const frontBottom = (236 + totalHeight) / 2 - 14;
  const frontTop = frontBottom - frontHeight;
  const frontRight = frontLeft + frontWidth;

  const backLeft = frontLeft + depthX;
  const backRight = frontRight + depthX;
  const backTop = frontTop - depthY;
  const backBottom = frontBottom - depthY;

  const waterRatio = isValid ? proportions.waterFillRatio : 0;
  const waterHeight = frontHeight * waterRatio;
  const waterFrontTop = frontBottom - waterHeight;
  const waterBackTop = backBottom - waterHeight;

  const centerTankX = (frontLeft + backRight) / 2;
  const centerTankY = (frontTop + frontBottom) / 2;

  return (
    <div className="relative flex flex-col items-center justify-between h-full min-h-[224px] py-1">
      <div className="flex w-full items-center justify-between px-1 mb-1">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-200/80">
          Esquema del acuario
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-400/12 border border-cyan-300/30 text-cyan-200 text-[10px] sm:text-[11px] font-bold tabular-nums">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          Agua {fillPercent}%
        </span>
      </div>

      <svg
        viewBox="0 0 360 236"
        className="w-full max-w-[330px] h-auto select-none"
        role="img"
        aria-label={`Diagrama interactivo de acuario con largo ${lengthLabel}, ancho ${widthLabel}, alto ${heightLabel} y nivel de llenado al ${fillPercent} por ciento`}
      >
        <defs>
          {/* Halo ambiental subacuático */}
          <radialGradient id="pezcode-tank-halo" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#2563eb" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>

          {/* Gradientes del volumen de agua */}
          <linearGradient id="pezcode-water-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#0284c7" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="pezcode-water-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0891b2" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#172554" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id="pezcode-water-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.62" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.28" />
          </linearGradient>

          {/* Reflejo sutil en cristal frontal */}
          <linearGradient id="pezcode-glass-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Halo suave detrás del acuario */}
        <ellipse
          cx={centerTankX}
          cy={centerTankY + 6}
          rx={totalWidth * 0.62}
          ry={totalHeight * 0.56}
          fill="url(#pezcode-tank-halo)"
        />

        {/* Sombra de apoyo del cristal */}
        <ellipse
          cx={centerTankX}
          cy={frontBottom + 4}
          rx={totalWidth * 0.44}
          ry="7"
          fill="rgba(2, 6, 23, 0.55)"
        />

        {/* Cara trasera del vidrio */}
        <polygon
          points={`${backLeft},${backTop} ${backRight},${backTop} ${backRight},${backBottom} ${backLeft},${backBottom}`}
          fill="rgba(148, 163, 184, 0.05)"
          stroke="rgba(148, 163, 184, 0.24)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Base interior */}
        <polygon
          points={`${frontLeft},${frontBottom} ${frontRight},${frontBottom} ${backRight},${backBottom} ${backLeft},${backBottom}`}
          fill="rgba(15, 23, 42, 0.42)"
          stroke="rgba(186, 230, 253, 0.25)"
          strokeWidth="1"
        />

        {/* Volumen de agua interactivo */}
        {isValid && waterHeight > 2 && (
          <g>
            {/* Cara lateral derecha del agua */}
            <polygon
              points={`${frontRight},${waterFrontTop} ${backRight},${waterBackTop} ${backRight},${backBottom} ${frontRight},${frontBottom}`}
              fill="url(#pezcode-water-side)"
            />
            {/* Cara frontal del agua */}
            <polygon
              points={`${frontLeft},${waterFrontTop} ${frontRight},${waterFrontTop} ${frontRight},${frontBottom} ${frontLeft},${frontBottom}`}
              fill="url(#pezcode-water-front)"
            />
            {/* Superficie luminosa del agua */}
            <polygon
              points={`${frontLeft},${waterFrontTop} ${frontRight},${waterFrontTop} ${backRight},${waterBackTop} ${backLeft},${waterBackTop}`}
              fill="url(#pezcode-water-top)"
              stroke="rgba(165, 243, 252, 0.9)"
              strokeWidth="1.2"
            />
            {/* Burbujas sutiles dentro del agua */}
            {waterHeight > 22 && (
              <g fill="#bae6fd">
                <circle cx={frontLeft + frontWidth * 0.24} cy={frontBottom - waterHeight * 0.34} r="2.1" opacity="0.45" />
                <circle cx={frontLeft + frontWidth * 0.29} cy={frontBottom - waterHeight * 0.58} r="1.4" opacity="0.35" />
                <circle cx={frontLeft + frontWidth * 0.72} cy={frontBottom - waterHeight * 0.44} r="1.8" opacity="0.4" />
                <circle cx={frontLeft + frontWidth * 0.68} cy={frontBottom - waterHeight * 0.72} r="1.2" opacity="0.32" />
              </g>
            )}
          </g>
        )}

        {/* Cristal frontal con brillo especular */}
        <polygon
          points={`${frontLeft},${frontTop} ${frontRight},${frontTop} ${frontRight},${frontBottom} ${frontLeft},${frontBottom}`}
          fill="url(#pezcode-glass-sheen)"
          stroke="rgba(224, 242, 254, 0.78)"
          strokeWidth="1.5"
        />
        {/* Cristal lateral derecho */}
        <polygon
          points={`${frontRight},${frontTop} ${backRight},${backTop} ${backRight},${backBottom} ${frontRight},${frontBottom}`}
          fill="rgba(255, 255, 255, 0.03)"
          stroke="rgba(186, 230, 253, 0.52)"
          strokeWidth="1.35"
        />
        {/* Arista superior izquierda y fondo */}
        <line
          x1={frontLeft}
          y1={frontTop}
          x2={backLeft}
          y2={backTop}
          stroke="rgba(186, 230, 253, 0.52)"
          strokeWidth="1.35"
        />
        <line
          x1={frontLeft}
          y1={frontBottom}
          x2={backLeft}
          y2={backBottom}
          stroke="rgba(148, 163, 184, 0.32)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Cotas visuales: Largo (inferior) */}
        <line
          x1={frontLeft}
          y1={frontBottom + 15}
          x2={frontRight}
          y2={frontBottom + 15}
          stroke="#22d3ee"
          strokeWidth="1.25"
        />
        <line x1={frontLeft} y1={frontBottom + 11} x2={frontLeft} y2={frontBottom + 19} stroke="#22d3ee" strokeWidth="1.25" />
        <line x1={frontRight} y1={frontBottom + 11} x2={frontRight} y2={frontBottom + 19} stroke="#22d3ee" strokeWidth="1.25" />
        <text
          x={(frontLeft + frontRight) / 2}
          y={frontBottom + 31}
          textAnchor="middle"
          fill="#67e8f9"
          fontSize="11.5"
          fontWeight="700"
        >
          Largo: {lengthLabel}
        </text>

        {/* Cotas visuales: Alto (izquierda) */}
        <line
          x1={frontLeft - 14}
          y1={frontTop}
          x2={frontLeft - 14}
          y2={frontBottom}
          stroke="#93c5fd"
          strokeWidth="1.25"
        />
        <line x1={frontLeft - 18} y1={frontTop} x2={frontLeft - 10} y2={frontTop} stroke="#93c5fd" strokeWidth="1.25" />
        <line x1={frontLeft - 18} y1={frontBottom} x2={frontLeft - 10} y2={frontBottom} stroke="#93c5fd" strokeWidth="1.25" />
        <text
          x={frontLeft - 22}
          y={(frontTop + frontBottom) / 2}
          textAnchor="middle"
          fill="#bfdbfe"
          fontSize="11"
          fontWeight="700"
          transform={`rotate(-90 ${frontLeft - 22} ${(frontTop + frontBottom) / 2})`}
        >
          Alto: {heightLabel}
        </text>

        {/* Cotas visuales: Ancho (profundidad derecha) */}
        <line
          x1={frontRight + 8}
          y1={frontBottom + 6}
          x2={backRight + 8}
          y2={backBottom + 6}
          stroke="#38bdf8"
          strokeWidth="1.25"
        />
        <circle cx={frontRight + 8} cy={frontBottom + 6} r="1.8" fill="#38bdf8" />
        <circle cx={backRight + 8} cy={backBottom + 6} r="1.8" fill="#38bdf8" />
        <text
          x={(frontRight + backRight) / 2 + 12}
          y={(frontBottom + backBottom) / 2 + 21}
          textAnchor="start"
          fill="#bae6fd"
          fontSize="11"
          fontWeight="700"
        >
          {widthLabel}
        </text>
      </svg>

      {/* Pie compacto de cotas en una línea equilibrada */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-blue-100/70">
        <span>
          Largo <strong className="text-cyan-200 font-bold">{lengthLabel}</strong>
        </span>
        <span className="text-white/25" aria-hidden="true">·</span>
        <span>
          Ancho <strong className="text-sky-200 font-bold">{widthLabel}</strong>
        </span>
        <span className="text-white/25" aria-hidden="true">·</span>
        <span>
          Alto <strong className="text-blue-200 font-bold">{heightLabel}</strong>
        </span>
      </div>
    </div>
  );
}

export default function HeroVolumeCalculator() {
  const [unit, setUnit] = useState<LengthUnit>('cm');
  const [lengthRaw, setLengthRaw] = useState<string>('60');
  const [widthRaw, setWidthRaw] = useState<string>('30');
  const [heightRaw, setHeightRaw] = useState<string>('35');
  const [fillPercent, setFillPercent] = useState<number>(DEFAULT_FILL_PERCENT);
  const [exactSource, setExactSource] = useState<{
    unit: LengthUnit;
    lengthRaw: string;
    widthRaw: string;
    heightRaw: string;
  }>({
    unit: 'cm',
    lengthRaw: '60',
    widthRaw: '30',
    heightRaw: '35',
  });

  const calculation = useMemo(
    () =>
      calculateHeroAquariumVolume({
        lengthRaw: exactSource.lengthRaw,
        widthRaw: exactSource.widthRaw,
        heightRaw: exactSource.heightRaw,
        unit: exactSource.unit,
        fillPercent,
      }),
    [exactSource, fillPercent]
  );

  const handleLengthChange = (next: string) => {
    setLengthRaw(next);
    setExactSource({ unit, lengthRaw: next, widthRaw, heightRaw });
  };

  const handleWidthChange = (next: string) => {
    setWidthRaw(next);
    setExactSource({ unit, lengthRaw, widthRaw: next, heightRaw });
  };

  const handleHeightChange = (next: string) => {
    setHeightRaw(next);
    setExactSource({ unit, lengthRaw, widthRaw, heightRaw: next });
  };

  const handleUnitChange = (nextUnit: LengthUnit) => {
    if (nextUnit === unit) return;
    if (nextUnit === exactSource.unit) {
      setLengthRaw(exactSource.lengthRaw);
      setWidthRaw(exactSource.widthRaw);
      setHeightRaw(exactSource.heightRaw);
    } else {
      setLengthRaw(convertDimensionValue(exactSource.lengthRaw, exactSource.unit, nextUnit));
      setWidthRaw(convertDimensionValue(exactSource.widthRaw, exactSource.unit, nextUnit));
      setHeightRaw(convertDimensionValue(exactSource.heightRaw, exactSource.unit, nextUnit));
    }
    setUnit(nextUnit);
  };

  const unitSuffix = unit === 'cm' ? 'cm' : 'in';
  const lengthLabel = lengthRaw.trim() ? `${lengthRaw.trim()} ${unitSuffix}` : `— ${unitSuffix}`;
  const widthLabel = widthRaw.trim() ? `${widthRaw.trim()} ${unitSuffix}` : `— ${unitSuffix}`;
  const heightLabel = heightRaw.trim() ? `${heightRaw.trim()} ${unitSuffix}` : `— ${unitSuffix}`;
  const fillProgressPercent = ((fillPercent - MIN_FILL_PERCENT) / (MAX_FILL_PERCENT - MIN_FILL_PERCENT)) * 100;

  const fieldErrors = calculation.valid ? {} : calculation.errors;

  return (
    <div
      id="calculadora-litraje"
      className="scroll-mt-24 w-full max-w-4xl mx-auto p-4 sm:p-6 md:p-7 rounded-[1.75rem] sm:rounded-[2rem] bg-linear-to-b from-white/[0.11] via-white/[0.06] to-blue-950/35 border border-white/20 backdrop-blur-2xl shadow-[0_30px_80px_-20px_rgba(2,6,23,0.85),0_0_50px_-15px_rgba(34,211,238,0.18)] transition-all hover:border-cyan-300/35 text-left relative overflow-hidden group"
    >
      {/* Brillo especular superior nativo del hero oceánico */}
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/65 to-transparent" />
      <div className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 bg-cyan-400/12 rounded-full blur-3xl group-hover:bg-cyan-400/18 transition-all duration-700" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-56 h-56 bg-blue-500/14 rounded-full blur-3xl" />

      <div className="relative z-10">
        {/* Encabezado refinado con jerarquía PezCode */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-4 sm:mb-5 border-b border-white/10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-[10px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Calculadora de Litraje
            </span>
            <h2 className="text-lg sm:text-2xl md:text-[26px] font-black tracking-tight leading-tight bg-clip-text text-transparent bg-linear-to-r from-white via-white to-cyan-100">
              Calcula los litros de tu acuario
            </h2>
          </div>

          <div
            role="group"
            aria-label="Unidad de medida"
            className="inline-flex self-start sm:self-center rounded-full bg-white/[0.06] border border-white/15 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => handleUnitChange('cm')}
              aria-pressed={unit === 'cm'}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                unit === 'cm'
                  ? 'bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_6px_18px_-4px_rgba(34,211,238,0.55)]'
                  : 'text-blue-100/80 hover:text-white'
              }`}
            >
              Centímetros (cm)
            </button>
            <button
              type="button"
              onClick={() => handleUnitChange('in')}
              aria-pressed={unit === 'in'}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                unit === 'in'
                  ? 'bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_6px_18px_-4px_rgba(34,211,238,0.55)]'
                  : 'text-blue-100/80 hover:text-white'
              }`}
            >
              Pulgadas (in)
            </button>
          </div>
        </div>

        {/* Cuerpo equilibrado en dos columnas integradas (sin cajas oscuras pesadas) */}
        <div className="grid grid-cols-1 md:grid-cols-[1.06fr_0.94fr] gap-5 md:gap-6 items-center">
          {/* Columna izquierda: medidas, llenado y resultados */}
          <div className="flex flex-col gap-4">
            {/* 3 entradas con unidad integrada */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <div>
                <label
                  htmlFor="calc-largo"
                  className="block text-[11px] sm:text-xs font-bold text-blue-100/85 mb-1.5 tracking-wide"
                >
                  Largo
                </label>
                <div
                  className={`flex items-center rounded-2xl bg-[#051024]/55 border px-3 py-2 transition-all focus-within:ring-2 ${
                    fieldErrors.length
                      ? 'border-rose-400/80 focus-within:ring-rose-400/25'
                      : 'border-white/15 hover:border-cyan-400/35 focus-within:border-cyan-400 focus-within:ring-cyan-400/25'
                  }`}
                >
                  <input
                    id="calc-largo"
                    name="largo"
                    type="text"
                    inputMode="decimal"
                    value={lengthRaw}
                    onChange={(e) => handleLengthChange(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.length)}
                    placeholder={unit === 'cm' ? '60' : '23.62'}
                    className="w-full min-w-0 bg-transparent text-base sm:text-lg font-extrabold text-white tabular-nums outline-none placeholder:text-blue-200/30"
                  />
                  <span className="ml-1 text-[11px] font-bold text-cyan-200/65 shrink-0">
                    {unitSuffix}
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="calc-ancho"
                  className="block text-[11px] sm:text-xs font-bold text-blue-100/85 mb-1.5 tracking-wide"
                >
                  Ancho
                </label>
                <div
                  className={`flex items-center rounded-2xl bg-[#051024]/55 border px-3 py-2 transition-all focus-within:ring-2 ${
                    fieldErrors.width
                      ? 'border-rose-400/80 focus-within:ring-rose-400/25'
                      : 'border-white/15 hover:border-cyan-400/35 focus-within:border-cyan-400 focus-within:ring-cyan-400/25'
                  }`}
                >
                  <input
                    id="calc-ancho"
                    name="ancho"
                    type="text"
                    inputMode="decimal"
                    value={widthRaw}
                    onChange={(e) => handleWidthChange(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.width)}
                    placeholder={unit === 'cm' ? '30' : '11.81'}
                    className="w-full min-w-0 bg-transparent text-base sm:text-lg font-extrabold text-white tabular-nums outline-none placeholder:text-blue-200/30"
                  />
                  <span className="ml-1 text-[11px] font-bold text-cyan-200/65 shrink-0">
                    {unitSuffix}
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="calc-alto"
                  className="block text-[11px] sm:text-xs font-bold text-blue-100/85 mb-1.5 tracking-wide"
                >
                  Alto
                </label>
                <div
                  className={`flex items-center rounded-2xl bg-[#051024]/55 border px-3 py-2 transition-all focus-within:ring-2 ${
                    fieldErrors.height
                      ? 'border-rose-400/80 focus-within:ring-rose-400/25'
                      : 'border-white/15 hover:border-cyan-400/35 focus-within:border-cyan-400 focus-within:ring-cyan-400/25'
                  }`}
                >
                  <input
                    id="calc-alto"
                    name="alto"
                    type="text"
                    inputMode="decimal"
                    value={heightRaw}
                    onChange={(e) => handleHeightChange(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.height)}
                    placeholder={unit === 'cm' ? '35' : '13.78'}
                    className="w-full min-w-0 bg-transparent text-base sm:text-lg font-extrabold text-white tabular-nums outline-none placeholder:text-blue-200/30"
                  />
                  <span className="ml-1 text-[11px] font-bold text-cyan-200/65 shrink-0">
                    {unitSuffix}
                  </span>
                </div>
              </div>
            </div>

            {/* Nivel de llenado con barra de progreso luminosa */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/12 px-3.5 py-3">
              <div className="flex items-center justify-between text-xs mb-2">
                <label htmlFor="calc-llenado" className="font-bold text-blue-100/90">
                  Nivel de llenado ajustable
                </label>
                <span className="px-2 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-300/30 font-extrabold text-cyan-200 tabular-nums text-[11px]">
                  {fillPercent}%
                </span>
              </div>
              <div className="relative flex items-center">
                <div className="pointer-events-none absolute left-0 right-0 h-1.5 rounded-full bg-white/12 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-cyan-400 to-blue-500"
                    style={{ width: `${fillProgressPercent}%` }}
                  />
                </div>
                <input
                  id="calc-llenado"
                  name="llenado"
                  type="range"
                  min={MIN_FILL_PERCENT}
                  max={MAX_FILL_PERCENT}
                  step={1}
                  value={fillPercent}
                  onChange={(e) => setFillPercent(Number(e.target.value))}
                  className="relative z-10 w-full h-4 appearance-none bg-transparent accent-cyan-400 cursor-pointer"
                />
              </div>
              <div className="flex justify-between text-[10px] text-blue-100/55 mt-1">
                <span>10%</span>
                <span>85–90% habitual</span>
                <span>100% total</span>
              </div>
            </div>

            {/* Validación o tarjetas luminosas de resultados */}
            {!calculation.valid ? (
              <div
                role="alert"
                className="rounded-2xl bg-rose-500/15 border border-rose-400/40 px-3.5 py-3 text-xs text-rose-100 font-medium"
              >
                {calculation.summaryError}
              </div>
            ) : (
              <div
                className="grid grid-cols-2 gap-3"
                aria-live="polite"
                data-testid="calculator-results"
              >
                {/* Capacidad bruta (total) */}
                <div className="rounded-2xl bg-white/[0.06] border border-white/15 px-3.5 py-3 backdrop-blur-md">
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-blue-200/75 mb-1">
                    Capacidad bruta
                  </span>
                  <p
                    className="text-2xl sm:text-[28px] font-black text-white tabular-nums leading-none"
                    data-testid="gross-liters-value"
                  >
                    {formatVolumeNumber(calculation.grossLiters, 1)}{' '}
                    <span className="text-xs sm:text-sm font-bold text-blue-200/80">L</span>
                  </p>
                  <p
                    className="text-[11px] sm:text-xs font-semibold text-blue-100/70 tabular-nums mt-1.5"
                    data-testid="gross-gallons-value"
                  >
                    {formatVolumeNumber(calculation.grossUsGallons, 1)} gal US
                  </p>
                </div>

                {/* Volumen estimado de agua */}
                <div className="rounded-2xl bg-linear-to-br from-cyan-400/18 via-blue-500/12 to-transparent border border-cyan-300/40 px-3.5 py-3 shadow-[0_12px_32px_-12px_rgba(34,211,238,0.35)]">
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-cyan-300 mb-1">
                    Agua estimada ({calculation.fillPercent}%)
                  </span>
                  <p
                    className="text-2xl sm:text-[28px] font-black text-cyan-200 tabular-nums leading-none"
                    data-testid="estimated-water-liters-value"
                  >
                    {formatVolumeNumber(calculation.estimatedWaterLiters, 1)}{' '}
                    <span className="text-xs sm:text-sm font-bold text-cyan-300">L</span>
                  </p>
                  <p
                    className="text-[11px] sm:text-xs font-semibold text-cyan-100/80 tabular-nums mt-1.5"
                    data-testid="estimated-water-gallons-value"
                  >
                    {formatVolumeNumber(calculation.estimatedWaterUsGallons, 1)} gal US
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Columna derecha: diagrama integrado sin marco oscuro pesado */}
          <div className="md:border-l md:border-white/10 md:pl-5 pt-2 md:pt-0 border-t border-white/10 md:border-t-0">
            <InteractiveTankDiagram
              proportions={calculation.diagram}
              lengthLabel={lengthLabel}
              widthLabel={widthLabel}
              heightLabel={heightLabel}
              fillPercent={fillPercent}
              isValid={calculation.valid}
            />
          </div>
        </div>

        {/* Explicación breve de medición interior + acceso discreto a Peces con volumen estimado */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <p className="text-[11px] sm:text-xs text-blue-100/75 leading-relaxed flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-white font-semibold">Cómo medir:</strong> toma el largo, ancho y alto desde el{' '}
              <strong className="text-cyan-200 font-semibold">interior del vidrio</strong> (sin marcos ni tapa). La capacidad bruta aplica{' '}
              <span className="font-mono text-cyan-200">L = largo × ancho × alto ÷ 1000</span> en cm; ajusta el nivel de llenado para estimar el agua real disponible.
            </span>
          </p>

          {calculation.valid && (
            <Link
              href={buildPecesVolumeHref(calculation.estimatedWaterLiters)}
              onClick={() => saveTransferredVolume(calculation.estimatedWaterLiters, 'estimado')}
              data-testid="explore-peces-with-volume"
              className="inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center text-[11px] sm:text-xs font-bold text-cyan-200 hover:text-white bg-cyan-400/12 hover:bg-cyan-400/20 border border-cyan-300/30 rounded-full px-3 py-1.5 transition-colors"
            >
              <span>
                Explorar peces ({formatVolumeNumber(calculation.estimatedWaterLiters, 1)} L) →
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
