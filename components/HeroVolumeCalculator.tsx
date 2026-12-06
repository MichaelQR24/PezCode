'use client';

import { useMemo, useState } from 'react';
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
  // Base coordinate box inside 320 x 210 viewBox
  const frontWidth = 104 + proportions.widthRatio * 74; // ~137..178
  const frontHeight = 62 + proportions.heightRatio * 56; // ~84..118
  const depthX = 20 + proportions.depthRatio * 30; // ~30..50
  const depthY = 12 + proportions.depthRatio * 18; // ~18..30

  const totalWidth = frontWidth + depthX;
  const totalHeight = frontHeight + depthY;

  const frontLeft = (320 - totalWidth) / 2 + 8;
  const frontBottom = (210 + totalHeight) / 2 - 12;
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

  return (
    <div className="relative flex flex-col items-center justify-center rounded-xl sm:rounded-2xl bg-slate-950/45 border border-white/15 px-3 py-2.5 h-full min-h-[200px]">
      <div className="flex w-full items-center justify-between text-[10px] sm:text-[11px] font-semibold text-blue-100/75 mb-1">
        <span className="uppercase tracking-wider text-cyan-300/90">Vista del acuario</span>
        <span className="px-2 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 tabular-nums">
          Llenado {fillPercent}%
        </span>
      </div>

      <svg
        viewBox="0 0 320 210"
        className="w-full max-w-[300px] h-auto select-none"
        role="img"
        aria-label={`Diagrama interactivo de acuario con largo ${lengthLabel}, ancho ${widthLabel}, alto ${heightLabel} y nivel de llenado al ${fillPercent} por ciento`}
      >
        <defs>
          <linearGradient id="pezcode-water-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="pezcode-water-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0891b2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.68" />
          </linearGradient>
          <linearGradient id="pezcode-water-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {/* Cara trasera del vidrio */}
        <polygon
          points={`${backLeft},${backTop} ${backRight},${backTop} ${backRight},${backBottom} ${backLeft},${backBottom}`}
          fill="rgba(148, 163, 184, 0.06)"
          stroke="rgba(148, 163, 184, 0.25)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        {/* Base interior */}
        <polygon
          points={`${frontLeft},${frontBottom} ${frontRight},${frontBottom} ${backRight},${backBottom} ${backLeft},${backBottom}`}
          fill="rgba(15, 23, 42, 0.45)"
          stroke="rgba(148, 163, 184, 0.28)"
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
            {/* Superficie del agua */}
            <polygon
              points={`${frontLeft},${waterFrontTop} ${frontRight},${waterFrontTop} ${backRight},${waterBackTop} ${backLeft},${waterBackTop}`}
              fill="url(#pezcode-water-top)"
              stroke="rgba(103, 232, 249, 0.85)"
              strokeWidth="1.25"
            />
          </g>
        )}

        {/* Estructura de vidrio frontal y lateral */}
        <polygon
          points={`${frontLeft},${frontTop} ${frontRight},${frontTop} ${frontRight},${frontBottom} ${frontLeft},${frontBottom}`}
          fill="rgba(255, 255, 255, 0.04)"
          stroke="rgba(226, 232, 240, 0.72)"
          strokeWidth="1.6"
        />
        <polygon
          points={`${frontRight},${frontTop} ${backRight},${backTop} ${backRight},${backBottom} ${frontRight},${frontBottom}`}
          fill="rgba(255, 255, 255, 0.03)"
          stroke="rgba(226, 232, 240, 0.55)"
          strokeWidth="1.4"
        />
        <line
          x1={frontLeft}
          y1={frontTop}
          x2={backLeft}
          y2={backTop}
          stroke="rgba(226, 232, 240, 0.55)"
          strokeWidth="1.4"
        />
        <line
          x1={frontLeft}
          y1={frontBottom}
          x2={backLeft}
          y2={backBottom}
          stroke="rgba(148, 163, 184, 0.35)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Cotas visuales: Largo (inferior) */}
        <line
          x1={frontLeft}
          y1={frontBottom + 13}
          x2={frontRight}
          y2={frontBottom + 13}
          stroke="#22d3ee"
          strokeWidth="1.2"
        />
        <line x1={frontLeft} y1={frontBottom + 9} x2={frontLeft} y2={frontBottom + 17} stroke="#22d3ee" strokeWidth="1.2" />
        <line x1={frontRight} y1={frontBottom + 9} x2={frontRight} y2={frontBottom + 17} stroke="#22d3ee" strokeWidth="1.2" />
        <text
          x={(frontLeft + frontRight) / 2}
          y={frontBottom + 27}
          textAnchor="middle"
          fill="#67e8f9"
          fontSize="11"
          fontWeight="700"
        >
          Largo: {lengthLabel}
        </text>

        {/* Cotas visuales: Alto (izquierda) */}
        <line
          x1={frontLeft - 12}
          y1={frontTop}
          x2={frontLeft - 12}
          y2={frontBottom}
          stroke="#93c5fd"
          strokeWidth="1.2"
        />
        <line x1={frontLeft - 16} y1={frontTop} x2={frontLeft - 8} y2={frontTop} stroke="#93c5fd" strokeWidth="1.2" />
        <line x1={frontLeft - 16} y1={frontBottom} x2={frontLeft - 8} y2={frontBottom} stroke="#93c5fd" strokeWidth="1.2" />
        <text
          x={frontLeft - 18}
          y={(frontTop + frontBottom) / 2}
          textAnchor="middle"
          fill="#bfdbfe"
          fontSize="10.5"
          fontWeight="700"
          transform={`rotate(-90 ${frontLeft - 18} ${(frontTop + frontBottom) / 2})`}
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
          strokeWidth="1.2"
        />
        <text
          x={(frontRight + backRight) / 2 + 12}
          y={(frontBottom + backBottom) / 2 + 19}
          textAnchor="start"
          fill="#bae6fd"
          fontSize="10.5"
          fontWeight="700"
        >
          {widthLabel}
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] sm:text-[11px] text-blue-100/70">
        <span>Largo: <strong className="text-cyan-200">{lengthLabel}</strong></span>
        <span aria-hidden="true">·</span>
        <span>Ancho: <strong className="text-sky-200">{widthLabel}</strong></span>
        <span aria-hidden="true">·</span>
        <span>Alto: <strong className="text-blue-200">{heightLabel}</strong></span>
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

  const fieldErrors = calculation.valid ? {} : calculation.errors;

  return (
    <div
      id="calculadora-litraje"
      className="scroll-mt-24 w-full max-w-3xl mx-auto mb-2 sm:mb-3 p-3.5 sm:p-5 md:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.07] border border-white/20 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] transition-all hover:border-cyan-400/40 text-left relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-700" />

      <div className="relative z-10">
        {/* Encabezado compacto con selector de unidad */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-3.5 sm:mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-[9px] sm:text-[11px] font-bold tracking-widest uppercase mb-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Calculadora de Litraje
            </span>
            <h2 className="text-base sm:text-xl md:text-2xl font-extrabold text-white tracking-tight leading-tight">
              Calcula los litros de tu acuario
            </h2>
          </div>

          <div
            role="group"
            aria-label="Unidad de medida"
            className="inline-flex self-start sm:self-center rounded-xl bg-slate-950/60 border border-white/15 p-1"
          >
            <button
              type="button"
              onClick={() => handleUnitChange('cm')}
              aria-pressed={unit === 'cm'}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                unit === 'cm'
                  ? 'bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-sm'
                  : 'text-blue-100/80 hover:text-white'
              }`}
            >
              Centímetros (cm)
            </button>
            <button
              type="button"
              onClick={() => handleUnitChange('in')}
              aria-pressed={unit === 'in'}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                unit === 'in'
                  ? 'bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-sm'
                  : 'text-blue-100/80 hover:text-white'
              }`}
            >
              Pulgadas (in)
            </button>
          </div>
        </div>

        {/* Cuerpo principal en dos columnas equilibradas */}
        <div className="grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] gap-3.5 sm:gap-4 items-stretch">
          {/* Controles y resultados */}
          <div className="flex flex-col justify-between gap-3">
            {/* 3 entradas numéricas */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              <div>
                <label
                  htmlFor="calc-largo"
                  className="block text-[11px] sm:text-xs font-bold text-blue-100/90 mb-1"
                >
                  Largo ({unitSuffix})
                </label>
                <input
                  id="calc-largo"
                  name="largo"
                  type="text"
                  inputMode="decimal"
                  value={lengthRaw}
                  onChange={(e) => handleLengthChange(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.length)}
                  placeholder={unit === 'cm' ? '60' : '23.6'}
                  className={`w-full rounded-xl bg-slate-950/65 px-2.5 py-2 text-sm sm:text-base font-bold text-white tabular-nums outline-none border transition-colors ${
                    fieldErrors.length
                      ? 'border-rose-400 focus:border-rose-300'
                      : 'border-white/15 focus:border-cyan-400'
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="calc-ancho"
                  className="block text-[11px] sm:text-xs font-bold text-blue-100/90 mb-1"
                >
                  Ancho ({unitSuffix})
                </label>
                <input
                  id="calc-ancho"
                  name="ancho"
                  type="text"
                  inputMode="decimal"
                  value={widthRaw}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.width)}
                  placeholder={unit === 'cm' ? '30' : '11.8'}
                  className={`w-full rounded-xl bg-slate-950/65 px-2.5 py-2 text-sm sm:text-base font-bold text-white tabular-nums outline-none border transition-colors ${
                    fieldErrors.width
                      ? 'border-rose-400 focus:border-rose-300'
                      : 'border-white/15 focus:border-cyan-400'
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="calc-alto"
                  className="block text-[11px] sm:text-xs font-bold text-blue-100/90 mb-1"
                >
                  Alto ({unitSuffix})
                </label>
                <input
                  id="calc-alto"
                  name="alto"
                  type="text"
                  inputMode="decimal"
                  value={heightRaw}
                  onChange={(e) => handleHeightChange(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.height)}
                  placeholder={unit === 'cm' ? '35' : '13.8'}
                  className={`w-full rounded-xl bg-slate-950/65 px-2.5 py-2 text-sm sm:text-base font-bold text-white tabular-nums outline-none border transition-colors ${
                    fieldErrors.height
                      ? 'border-rose-400 focus:border-rose-300'
                      : 'border-white/15 focus:border-cyan-400'
                  }`}
                />
              </div>
            </div>

            {/* Nivel de llenado ajustable */}
            <div className="rounded-xl bg-slate-950/45 border border-white/12 px-3 py-2.5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="calc-llenado" className="font-bold text-blue-100/90">
                  Nivel de llenado ajustable
                </label>
                <span className="font-extrabold text-cyan-300 tabular-nums">
                  {fillPercent}%
                </span>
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
                className="w-full h-2 rounded-lg appearance-none bg-slate-800 accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-blue-100/60 mt-1">
                <span>10%</span>
                <span>85–90% habitual</span>
                <span>100% total</span>
              </div>
            </div>

            {/* Mensaje de validación o resultados */}
            {!calculation.valid ? (
              <div
                role="alert"
                className="rounded-xl bg-rose-500/15 border border-rose-400/40 px-3 py-2.5 text-xs text-rose-100 font-medium"
              >
                {calculation.summaryError}
              </div>
            ) : (
              <div
                className="grid grid-cols-2 gap-2.5"
                aria-live="polite"
                data-testid="calculator-results"
              >
                {/* Capacidad bruta (total) */}
                <div className="rounded-xl bg-slate-950/55 border border-white/15 p-3">
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-200/80 mb-0.5">
                    Capacidad bruta
                  </span>
                  <p
                    className="text-xl sm:text-2xl font-black text-white tabular-nums leading-tight"
                    data-testid="gross-liters-value"
                  >
                    {formatVolumeNumber(calculation.grossLiters, 1)}{' '}
                    <span className="text-xs sm:text-sm font-bold text-blue-200/90">L</span>
                  </p>
                  <p
                    className="text-[11px] sm:text-xs font-semibold text-blue-200/75 tabular-nums mt-0.5"
                    data-testid="gross-gallons-value"
                  >
                    {formatVolumeNumber(calculation.grossUsGallons, 1)} gal US
                  </p>
                </div>

                {/* Volumen estimado de agua */}
                <div className="rounded-xl bg-cyan-500/12 border border-cyan-400/40 p-3">
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-0.5">
                    Agua estimada ({calculation.fillPercent}%)
                  </span>
                  <p
                    className="text-xl sm:text-2xl font-black text-cyan-200 tabular-nums leading-tight"
                    data-testid="estimated-water-liters-value"
                  >
                    {formatVolumeNumber(calculation.estimatedWaterLiters, 1)}{' '}
                    <span className="text-xs sm:text-sm font-bold text-cyan-300">L</span>
                  </p>
                  <p
                    className="text-[11px] sm:text-xs font-semibold text-cyan-100/80 tabular-nums mt-0.5"
                    data-testid="estimated-water-gallons-value"
                  >
                    {formatVolumeNumber(calculation.estimatedWaterUsGallons, 1)} gal US
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Diagrama interactivo del acuario */}
          <InteractiveTankDiagram
            proportions={calculation.diagram}
            lengthLabel={lengthLabel}
            widthLabel={widthLabel}
            heightLabel={heightLabel}
            fillPercent={fillPercent}
            isValid={calculation.valid}
          />
        </div>

        {/* Explicación breve de medición interior */}
        <p className="mt-3 pt-2.5 border-t border-white/12 text-[11px] sm:text-xs text-blue-100/75 leading-relaxed">
          <strong className="text-white font-semibold">Cómo medir:</strong> toma el largo, ancho y alto desde el <strong className="text-cyan-200 font-semibold">interior del vidrio</strong> (sin incluir marcos ni tapa). La capacidad bruta aplica{' '}
          <span className="font-mono text-cyan-200">L = largo × ancho × alto ÷ 1000</span> en cm; ajusta el nivel de llenado para estimar el agua real disponible.
        </p>
      </div>
    </div>
  );
}
