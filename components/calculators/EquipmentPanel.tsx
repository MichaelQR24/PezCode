import { useState } from 'react';
import Link from 'next/link';
import { calculateFilterFlow, calculateHeater, formatAmount, parseInRange, type HeaterResult } from '@/lib/calculatorUtils';
import { getRoomGuide, getTargetTemperatureGuide } from '@/lib/calculatorFields';
import type { SceneEffect } from '@/lib/aquarium3d/sceneModel';
import AquariumScene from './AquariumScene';
import { FILTER_SOURCES, HEATER_SOURCE, OXYGEN_SOURCE } from './calculatorSources';
import { CalculatorCard, Formula, MainResult, NumberField, ResultError, ResultList, ResultNote } from './CalculatorUI';
import Explanation from './Explanation';
import type { PanelProps } from './LitersField';
import LitersField from './LitersField';

function describeUnits({ units }: HeaterResult): string {
  if (units.length === 0) return 'No hace falta';
  return units.length === 1 ? `${units[0]} W` : `${units.length} × ${units[0]} W`;
}

export default function EquipmentPanel(props: PanelProps) {
  const [roomRaw, setRoomRaw] = useState('20');
  const [targetRaw, setTargetRaw] = useState('25');
  const room = parseInRange(roomRaw, 0, 40);
  const target = parseInRange(targetRaw, 10, 34);
  const { liters } = props;
  const heater = liters !== null && room !== null && target !== null ? calculateHeater(liters, room, target) : null;
  const flow = liters !== null ? calculateFilterFlow(liters) : null;
  const heaterLabel = heater && heater.units.length > 0 ? `Calentador ${describeUnits(heater)}` : null;
  // La intensidad depende de los grados que hay que subir; la corriente, de los litros.
  const heat = room !== null && target !== null ? Math.min(1, Math.max(0, target - room) / 15) : 0;
  const flowMax = flow ? flow.max : 0;
  const effect: SceneEffect = {
    kind: 'equipment', heaterLabel, heat, flowLabel: `Filtro ${formatAmount(flowMax, 0)} L/h`, flow: Math.min(1, flowMax / 2000),
  };

  return (
    <>
      <CalculatorCard
        title="Calentador y filtro"
        intro="Calcula qué potencia y qué caudal buscar cuando compres los equipos."
        fields={
          <div className="space-y-5">
            <LitersField id="equipo-litros" {...props} />
            <div className="space-y-5">
              <NumberField id="equipo-ambiente" label="Habitación en invierno" unit="°C" guide={getRoomGuide(roomRaw, targetRaw)} value={roomRaw} onChange={setRoomRaw} />
              <NumberField id="equipo-agua" label="Agua del acuario" unit="°C" guide={getTargetTemperatureGuide(targetRaw)} value={targetRaw} onChange={setTargetRaw} />
            </div>
          </div>
        }
        scene={props.model && <AquariumScene model={props.model} effect={effect} label="Acuario en 3D con el calentador y la corriente del filtro." />}
        main={heater
          ? <MainResult label="Calentador" value={describeUnits(heater)} unit="" testId="heater-size" />
          : <ResultError>Escribe los litros, la temperatura de la habitación (0 a 40 °C) y la del agua (10 a 34 °C).</ResultError>}
        details={heater && flow && (
          <>
            <ResultList items={[
              { label: 'Potencia calculada', value: `${formatAmount(heater.watts, 0)} W` },
              { label: 'Caudal del filtro', value: `${formatAmount(flow.min, 0)} a ${formatAmount(flow.max, 0)} L/h` },
            ]} />
            <ResultNote>
              {heater.units.length > 1
                ? 'Es mejor repartir la potencia entre varios calentadores: si uno falla, el otro sigue calentando.'
                : heater.units.length === 0
                  ? 'La habitación ya mantiene el agua a esa temperatura. Vigila con un termómetro que no se caliente de más.'
                  : 'Comprueba siempre la temperatura con un termómetro aparte del calentador.'}
            </ResultNote>
          </>
        )}
      />

      <Explanation sources={[HEATER_SOURCE, ...FILTER_SOURCES, OXYGEN_SOURCE]}>
        <h3>Por qué no basta con «1 vatio por litro»</h3>
        <p>
          El calentador solo tiene que cubrir la diferencia entre la habitación y el agua. Mantener 25 °C en una casa a 22 °C
          cuesta mucho menos que hacerlo en una casa a 15 °C. Por eso la calculadora te pide las dos temperaturas.
        </p>
        <Formula>Litros × grados que hay que subir × 0.24 = vatios</Formula>
        <p>
          Sale de una regla muy usada en acuariofilia: 5 vatios por galón para subir unos 5.5 °C (10 °F) en un acuario con tapa.
          Es orientativa. Un acuario sin tapa o muy pequeño pierde calor más rápido.
        </p>
        <h3>Qué caudal debe tener el filtro</h3>
        <p>
          Lo habitual es que mueva entre 4 y 6 veces el agua del acuario cada hora. El caudal de la caja suele medirse con el
          filtro vacío y baja cuando tiene material y suciedad, así que apunta a la parte alta del rango.
        </p>
        <ul>
          <li><strong>Peces que ensucian mucho,</strong> como los <Link href="/peces/goldfish">goldfish</Link> o el <Link href="/peces/oscar">Óscar</Link>: elige un filtro con más caudal y más material biológico.</li>
          <li><strong>Peces de aguas tranquilas,</strong> como el <Link href="/peces/betta">Betta</Link>: reduce la fuerza de la salida para que no tengan que nadar contra la corriente.</li>
        </ul>
        <p>El caudal no lo es todo: en la <Link href="/aprende/filtracion">guía de filtración</Link> verás qué material poner dentro.</p>
      </Explanation>
    </>
  );
}
