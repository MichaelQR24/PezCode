import { useState } from 'react';
import Link from 'next/link';
import { calculateWaterChange, formatAmount, parseInRange } from '@/lib/calculatorUtils';
import { getCurrentNitrateGuide, getTapNitrateGuide, getTargetNitrateGuide } from '@/lib/calculatorFields';
import type { SceneEffect } from '@/lib/aquarium3d/sceneModel';
import AquariumScene from './AquariumScene';
import { WATER_SOURCES } from './calculatorSources';
import { CalculatorCard, Formula, MainResult, NumberField, ResultError, ResultList, ResultNote } from './CalculatorUI';
import Explanation from './Explanation';
import type { PanelProps } from './LitersField';
import LitersField from './LitersField';

export default function WaterChangePanel(props: PanelProps) {
  const [currentRaw, setCurrentRaw] = useState('40');
  const [targetRaw, setTargetRaw] = useState('20');
  const [tapRaw, setTapRaw] = useState('5');
  const current = parseInRange(currentRaw, 0, 1000);
  const target = parseInRange(targetRaw, 1, 1000);
  const tap = parseInRange(tapRaw, 0, 1000);
  const { liters } = props;
  const change = current !== null && target !== null && tap !== null ? calculateWaterChange(current, target, tap) : null;

  const plan = change?.ok && liters !== null ? change.value : null;
  const litersPerChange = plan && liters !== null ? liters * plan.fraction : 0;
  const fraction = plan?.fraction ?? 0;
  const before = current ?? 0;
  const after = before + ((tap ?? 0) - before) * fraction;
  const effect: SceneEffect = {
    kind: 'change', fraction, before, after, label: `Saca ${formatAmount(litersPerChange)} L`,
  };

  let main = <ResultError>Escribe los litros y los tres valores de nitrato con números.</ResultError>;
  if (change && !change.ok) main = <ResultError>{change.error}</ResultError>;
  if (plan) {
    main = <MainResult label={plan.changes > 1 ? 'Agua en cada cambio' : 'Agua que cambias'} value={formatAmount(litersPerChange)} unit="litros" testId="water-change" />;
  }

  return (
    <>
      <CalculatorCard
        title="Cambio de agua"
        intro="Calcula cuánta agua cambiar para bajar el nitrato que marca tu test."
        fields={
          <div className="space-y-5">
            <LitersField id="cambio-litros" {...props} />
            <div className="space-y-5">
              <NumberField id="cambio-actual" label="Nitrato hoy" unit="ppm" guide={getCurrentNitrateGuide(currentRaw, targetRaw)} value={currentRaw} onChange={setCurrentRaw} />
              <NumberField id="cambio-objetivo" label="Objetivo" unit="ppm" guide={getTargetNitrateGuide(targetRaw, tapRaw)} value={targetRaw} onChange={setTargetRaw} />
              <NumberField id="cambio-grifo" label="Agua nueva" unit="ppm" guide={getTapNitrateGuide(tapRaw, targetRaw)} value={tapRaw} onChange={setTapRaw} />
            </div>
          </div>
        }
        scene={props.model && <AquariumScene model={props.model} effect={effect} label="Acuario en 3D que se vacía hasta la línea amarilla y se vuelve a llenar con agua nueva." />}
        main={main}
        details={plan && (plan.changes === 0
          ? <ResultNote>Tu nitrato ya está en el objetivo. Sigue con tus cambios de agua habituales.</ResultNote>
          : (
            <>
              <ResultList items={[
                { label: 'Parte del agua', value: `${formatAmount(plan.fraction * 100, 0)} %` },
                { label: 'Número de cambios', value: String(plan.changes) },
                { label: 'Nitrato tras el primero', value: `${formatAmount(after, 0)} ppm` },
              ]} />
              <ResultNote>
                {plan.changes === 1
                  ? 'Usa agua sin cloro y a la misma temperatura que la del acuario.'
                  : 'Hazlos en días distintos, con agua sin cloro y a la misma temperatura. Mide el nitrato entre uno y otro.'}
                {' '}El color del agua es solo una ayuda visual: el nitrato no se ve.
              </ResultNote>
            </>
          ))}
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
