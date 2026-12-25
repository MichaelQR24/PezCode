import { useState } from 'react';
import Link from 'next/link';
import { calculateWaterChange, formatAmount, parseInRange } from '@/lib/calculatorUtils';
import { WATER_SOURCES } from './calculatorSources';
import { CalculatorCard, Explanation, Formula, MainResult, NumberField, ResultError, ResultList, ResultNote } from './CalculatorUI';
import type { LitersProps } from './LitersField';
import LitersField from './LitersField';

export default function WaterChangePanel(props: LitersProps) {
  const [currentRaw, setCurrentRaw] = useState('40');
  const [targetRaw, setTargetRaw] = useState('20');
  const [tapRaw, setTapRaw] = useState('5');
  const current = parseInRange(currentRaw, 0, 1000);
  const target = parseInRange(targetRaw, 1, 1000);
  const tap = parseInRange(tapRaw, 0, 1000);
  const { liters } = props;
  const change = current !== null && target !== null && tap !== null ? calculateWaterChange(current, target, tap) : null;

  let result = <ResultError>Escribe los litros y los tres valores de nitrato con números.</ResultError>;
  if (change && !change.ok) result = <ResultError>{change.error}</ResultError>;
  if (change?.ok && liters !== null) {
    const { fraction, changes } = change.value;
    result = changes === 0 ? (
      <>
        <MainResult label="Agua que hay que cambiar" value="0" unit="litros" testId="water-change" />
        <ResultNote>Tu nitrato ya está en el objetivo. Sigue con tus cambios de agua habituales.</ResultNote>
      </>
    ) : (
      <>
        <MainResult label={changes === 1 ? 'Agua que hay que cambiar' : 'Agua en cada cambio'} value={formatAmount(liters * fraction)} unit="litros" testId="water-change" />
        <ResultList items={[
          { label: 'Parte del acuario', value: `${formatAmount(fraction * 100, 0)} %` },
          { label: 'Número de cambios', value: String(changes) },
        ]} />
        <ResultNote>
          {changes === 1
            ? 'Usa agua sin cloro y a la misma temperatura que la del acuario.'
            : 'Hazlos en días distintos, con agua sin cloro y a la misma temperatura. Mide el nitrato entre uno y otro.'}
        </ResultNote>
      </>
    );
  }

  return (
    <>
      <CalculatorCard
        title="Cambio de agua"
        intro="Calcula cuánta agua cambiar para bajar el nitrato que marca tu test."
        fields={
          <div className="space-y-4">
            <LitersField id="cambio-litros" {...props} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <NumberField id="cambio-actual" label="Nitrato hoy" unit="ppm" value={currentRaw} onChange={setCurrentRaw} />
              <NumberField id="cambio-objetivo" label="Objetivo" unit="ppm" value={targetRaw} onChange={setTargetRaw} />
              <NumberField id="cambio-grifo" label="Agua nueva" unit="ppm" hint="Mide también el agua del grifo." value={tapRaw} onChange={setTapRaw} />
            </div>
          </div>
        }
        result={result}
      />

      <Explanation sources={WATER_SOURCES}>
        <h3>Cómo se calcula</h3>
        <Formula>Parte que se cambia = (nitrato hoy − objetivo) ÷ (nitrato hoy − nitrato del agua nueva)</Formula>
        <p>
          Al cambiar agua, el nitrato se diluye. Si el agua del grifo ya trae nitrato, hay que cambiar más. Cuando hace falta
          cambiar más de la mitad, la calculadora lo reparte en varios cambios para que el agua no varíe de golpe.
        </p>
        <h3>Qué nitrato buscar</h3>
        <p>
          Para la mayoría de acuarios procuramos quedar por debajo de 20 ppm. Algunas especies delicadas, como
          el <Link href="/peces/disco">pez disco</Link>, necesitan menos de 10 ppm.
        </p>
        <h3>Si hay amoníaco o nitrito</h3>
        <p>
          Esta calculadora es solo para el nitrato. Si el test marca amoníaco o nitrito, el filtro no está procesando los
          desechos. Haz un cambio parcial, da menos comida, mide a diario y revisa la <Link href="/aprende/ciclado">guía del ciclado</Link>.
        </p>
      </Explanation>
    </>
  );
}
