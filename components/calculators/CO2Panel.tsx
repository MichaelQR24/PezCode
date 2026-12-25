import { useState } from 'react';
import Link from 'next/link';
import { CO2_HIGH_PPM, CO2_LOW_PPM, calculateCO2, calculateCO2Range, formatAmount, getCO2Level, parseInRange, type CO2Level } from '@/lib/calculatorUtils';
import type { SceneEffect, SceneModel } from '@/lib/aquarium3d/sceneModel';
import AquariumScene from './AquariumScene';
import { CO2_SOURCES } from './calculatorSources';
import { CalculatorCard, Explanation, Formula, MainResult, NumberField, ResultError, ResultList, ResultNote } from './CalculatorUI';

const LEVELS: Record<CO2Level, { label: string; note: string }> = {
  bajo: {
    label: 'Bajo para plantas exigentes',
    note: 'Es normal en un acuario sin CO2 añadido y no daña a los peces. Las plantas fáciles crecen bien así.',
  },
  objetivo: {
    label: 'Dentro del rango habitual',
    note: 'Mantén el mismo nivel cada día y observa a los peces.',
  },
  alto: {
    label: 'Alto: riesgo para los peces',
    note: 'Baja la inyección. Si los peces respiran en la superficie, corta el CO2, airea el agua y haz un cambio de agua grande.',
  },
};

export default function CO2Panel({ model }: { model: SceneModel | null }) {
  const [phRaw, setPhRaw] = useState('6.8');
  const [khRaw, setKhRaw] = useState('4');
  const ph = parseInRange(phRaw, 5, 9);
  const kh = parseInRange(khRaw, 1, 30);
  const isValid = ph !== null && kh !== null;
  const range = isValid ? calculateCO2Range(ph, kh) : null;
  const ppm = isValid ? calculateCO2(ph, kh) : 0;
  const levelId = getCO2Level(ppm);
  const level = LEVELS[levelId];
  const effect: SceneEffect = { kind: 'co2', level: levelId, ppm };

  return (
    <>
      <CalculatorCard
        title="CO2 para plantas"
        intro="Estima el CO2 disuelto a partir del pH y del KH. Mídelos a la vez, con la inyección ya estable."
        fields={
          <div className="space-y-4">
            <NumberField id="co2-ph" label="pH" slider={{ min: 5.5, max: 8.5, step: 0.1 }} hint="Entre 5 y 9." value={phRaw} onChange={setPhRaw} />
            <NumberField id="co2-kh" label="KH" unit="dKH" slider={{ min: 1, max: 20, step: 0.5 }} hint="Entre 1 y 30. Con menos de 1, el cálculo no sirve." value={khRaw} onChange={setKhRaw} />
          </div>
        }
        scene={model && <AquariumScene model={model} effect={effect} label={`Acuario plantado en 3D. Nivel de CO2: ${level.label}.`} />}
        main={range
          ? <MainResult label="CO2 estimado" value={formatAmount(ppm, 0)} unit="ppm" testId="co2-ppm" />
          : <ResultError>Escribe un pH entre 5 y 9 y un KH entre 1 y 30.</ResultError>}
        details={range && (
          <>
            <ResultList items={[
              { label: 'Nivel', value: level.label },
              { label: 'Margen por el error de los tests', value: `${formatAmount(range.min, 0)} a ${formatAmount(range.max, 0)} ppm` },
            ]} />
            <ResultNote>{level.note} En el dibujo, el indicador del vidrio se pone azul, verde o amarillo según el nivel.</ResultNote>
          </>
        )}
      />

      <Explanation sources={CO2_SOURCES}>
        <h3>Cómo se calcula</h3>
        <Formula>CO2 (ppm) = 3 × KH × 10^(7 − pH)</Formula>
        <p>
          El CO2 acidifica el agua y el KH amortigua ese cambio. Por eso, si conoces el pH y el KH, puedes estimar el CO2.
          Un error pequeño cambia mucho el resultado, así que la calculadora muestra el margen que deja leer mal el pH
          por 0.2 y el KH por 0.5.
        </p>
        <h3>Cómo leer el resultado</h3>
        <ul>
          <li><strong>Menos de {CO2_LOW_PPM} ppm:</strong> suficiente para Anubias, helecho de Java, musgos y otras plantas fáciles.</li>
          <li><strong>De {CO2_LOW_PPM} a {CO2_HIGH_PPM} ppm:</strong> el rango que se busca en acuarios plantados con CO2 añadido.</li>
          <li><strong>Más de {CO2_HIGH_PPM} ppm:</strong> no compensa el riesgo. Los peces pueden boquear, quedarse quietos y morir.</li>
        </ul>
        <h3>Cuándo se equivoca</h3>
        <p>
          La fórmula supone que el CO2 es lo único que baja el pH. Los troncos, las hojas, la turba, los suelos para plantas y
          los productos con fosfatos también lo bajan. En esos acuarios saldrá más CO2 del que hay.
        </p>
        <p>
          Para confirmar, usa un indicador permanente (<em>drop checker</em>) con solución de 4 dKH. Verde lima equivale a unos
          30 ppm, azul es poco y amarillo es demasiado. Tarda horas en cambiar, así que fíjate siempre también en los peces.
        </p>
        <p>Más detalles en la <Link href="/aprende/plantado">guía del acuario plantado</Link>.</p>
      </Explanation>
    </>
  );
}
