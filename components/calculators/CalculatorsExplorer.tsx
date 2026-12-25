'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Droplets, Fish, Leaf, RefreshCw, Thermometer } from 'lucide-react';
import { GRAVEL_DEPTH_CM, calculateTank, formatAmount, parseInRange, type TankInput } from '@/lib/calculatorUtils';
import CO2Panel from './CO2Panel';
import EquipmentPanel from './EquipmentPanel';
import FishPanel, { type CalculatorFish } from './FishPanel';
import type { LitersProps } from './LitersField';
import TankPanel from './TankPanel';
import WaterChangePanel from './WaterChangePanel';

const TABS = [
  { id: 'volumen', label: 'Litros y peso', Icon: Droplets },
  { id: 'equipo', label: 'Calentador y filtro', Icon: Thermometer },
  { id: 'agua', label: 'Cambio de agua', Icon: RefreshCw },
  { id: 'peces', label: 'Qué peces caben', Icon: Fish },
  { id: 'co2', label: 'CO2 para plantas', Icon: Leaf },
] as const;
type TabId = (typeof TABS)[number]['id'];

const INITIAL_TANK: TankInput = {
  lengthRaw: '60',
  widthRaw: '30',
  heightRaw: '35',
  unit: 'cm',
  gapCmRaw: '3',
  substrateCmRaw: String(GRAVEL_DEPTH_CM),
  glassMmRaw: '6',
};

function findTab(value: string | null): TabId | null {
  // «poblacion» era el nombre de la antigua calculadora de carga biológica.
  const id = value === 'poblacion' ? 'peces' : value;
  return TABS.find((tab) => tab.id === id)?.id ?? null;
}

export default function CalculatorsExplorer({ species }: { species: readonly CalculatorFish[] }) {
  const [activeTab, setActiveTab] = useState<TabId>('volumen');
  const [tank, setTank] = useState<TankInput>(INITIAL_TANK);
  /** Litros escritos a mano; mientras sea null se usan los del acuario medido. */
  const [manualLiters, setManualLiters] = useState<string | null>(null);
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  // La página es estática: la pestaña de la dirección (?tab=co2) se lee en el navegador.
  useEffect(() => {
    const tab = findTab(new URLSearchParams(window.location.search).get('tab'));
    if (tab) setActiveTab(tab);
  }, []);

  const tankResult = useMemo(() => calculateTank(tank), [tank]);
  const litersRaw = manualLiters ?? (tankResult.ok ? formatAmount(tankResult.value.waterLiters) : '');
  const litersProps: LitersProps = {
    litersRaw,
    liters: parseInRange(litersRaw, 1, 100000),
    fromTank: manualLiters === null && tankResult.ok,
    onLitersChange: setManualLiters,
  };

  const selectTab = (id: TabId) => {
    setActiveTab(id);
    window.history.replaceState(window.history.state, '', id === 'volumen' ? '/calculadoras' : `/calculadoras?tab=${id}`);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    const next = TABS[(index + step + TABS.length) % TABS.length].id;
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  const panels: Record<TabId, React.ReactNode> = {
    volumen: (
      <TankPanel
        tank={tank}
        result={tankResult}
        onChange={(changes) => {
          setTank((previous) => ({ ...previous, ...changes }));
          setManualLiters(null);
        }}
      />
    ),
    equipo: <EquipmentPanel {...litersProps} />,
    agua: <WaterChangePanel {...litersProps} />,
    peces: <FishPanel showList={activeTab === 'peces'} species={species} {...litersProps} />,
    co2: <CO2Panel />,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10">
      <div role="tablist" aria-label="Elige una calculadora" className="flex flex-wrap gap-2 mb-6">
        {TABS.map(({ id, label, Icon }, index) => (
          <button
            key={id}
            ref={(element) => { tabRefs.current[id] = element; }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={activeTab === id}
            aria-controls={`panel-${id}`}
            tabIndex={activeTab === id ? 0 : -1}
            onClick={() => selectTab(id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 min-h-11 rounded-full text-sm border transition-colors cursor-pointer ${
              activeTab === id
                ? 'bg-[#245fc5] border-[#245fc5] text-white font-bold'
                : 'bg-white border-[#dce4ef] text-slate-700 hover:border-blue-300'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      {TABS.map(({ id }) => (
        <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={activeTab !== id}>
          {panels[id]}
        </div>
      ))}
    </div>
  );
}
