import { NumberField } from './CalculatorUI';

export interface LitersProps {
  litersRaw: string;
  /** Litros ya validados, o null si el dato no sirve. */
  liters: number | null;
  /** true cuando los litros salen de las medidas del acuario. */
  fromTank: boolean;
  onLitersChange: (raw: string) => void;
}

/** Litros de agua compartidos por todas las calculadoras. */
export default function LitersField({ id, litersRaw, fromTank, onLitersChange }: LitersProps & { id: string }) {
  return (
    <NumberField
      id={id}
      label="Litros de agua"
      unit="L"
      hint={fromTank ? 'Vienen de las medidas de «Litros y peso». Puedes escribir otros.' : 'Usa los litros de agua real, no la capacidad de la caja.'}
      value={litersRaw}
      onChange={onLitersChange}
    />
  );
}
