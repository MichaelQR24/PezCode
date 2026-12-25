import { getLitersGuide } from '@/lib/calculatorFields';
import type { SceneModel } from '@/lib/aquarium3d/sceneModel';
import { NumberField } from './CalculatorUI';

export interface LitersProps {
  litersRaw: string;
  /** Litros ya validados, o null si el dato no sirve. */
  liters: number | null;
  /** true cuando los litros salen de las medidas del acuario. */
  fromTank: boolean;
  onLitersChange: (raw: string) => void;
}

/** Lo que recibe cada panel para dibujar el acuario; null mientras su pestaña está cerrada. */
export interface PanelProps extends LitersProps {
  model: SceneModel | null;
}

/** Litros de agua compartidos por todas las calculadoras. */
export default function LitersField({ id, litersRaw, fromTank, onLitersChange }: LitersProps & { id: string }) {
  return (
    <NumberField
      id={id}
      label={fromTank ? 'Litros de tu acuario' : 'Litros de agua'}
      unit="L"
      guide={getLitersGuide(litersRaw)}
      value={litersRaw}
      onChange={onLitersChange}
    />
  );
}
