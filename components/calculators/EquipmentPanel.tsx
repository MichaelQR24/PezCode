import { useState } from 'react';
import Link from 'next/link';
import { calculateFilterFlow, calculateHeater, formatAmount, parseInRange, type HeaterResult } from '@/lib/calculatorUtils';
import { FILTER_SOURCES, HEATER_SOURCE } from './calculatorSources';
import { CalculatorCard, Explanation, Formula, MainResult, NumberField, ResultError, ResultList, ResultNote } from './CalculatorUI';
import type { LitersProps } from './LitersField';
import LitersField from './LitersField';

function describeUnits({ units }: HeaterResult): string {
  if (units.length === 0) return 'No hace falta';
  return units.length === 1 ? `1 de ${units[0]} W` : `${units.length} de ${units[0]} W`;
}

export default function EquipmentPanel(props: LitersProps) {
  const [roomRaw, setRoomRaw] = useState('20');
  const [targetRaw, setTargetRaw] = useState('25');
  const room = parseInRange(roomRaw, 0, 40);
  const target = parseInRange(targetRaw, 10, 34);
  const { liters } = props;
  const heater = liters !== null && room !== null && target !== null ? calculateHeater(liters, room, target) : null;
  const flow = liters !== null ? calculateFilterFlow(liters) : null;

  return (
    <>
      <CalculatorCard
        title="Calentador y filtro"
        intro="Calcula qué potencia y qué caudal buscar cuando compres los equipos."
        fields={
          <div className="space-y-4">
            <LitersField id="equipo-litros" {...props} />
            <div className="grid grid-cols-2 gap-3">
              <NumberField id="equipo-ambiente" label="Habitación" unit="°C" hint="La temperatura más baja que alcanza en invierno." value={roomRaw} onChange={setRoomRaw} />
              <NumberField id="equipo-agua" label="Acuario" unit="°C" hint="La que necesita tu pez. Está en su ficha." value={targetRaw} onChange={setTargetRaw} />
            </div>
          </div>
        }
        result={heater && flow ? (
          <>
            <MainResult label="Calentador recomendado" value={describeUnits(heater)} unit="" testId="heater-size" />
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
        ) : <ResultError>Escribe los litros, la temperatura de la habitación (0 a 40 °C) y la del agua (10 a 34 °C).</ResultError>}
      />

      <Explanation sources={[HEATER_SOURCE, ...FILTER_SOURCES]}>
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
