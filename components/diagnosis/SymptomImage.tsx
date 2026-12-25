import Image from 'next/image';
import { getSignLabel, type SignId } from '@/lib/diagnosis';

const WIDTH = { card: 440, sheet: 880 } as const;

/** Imagen realista de una señal, creada con IA. Quien la use debe mostrar el aviso cerca. */
export default function SymptomImage({ sign, size = 'card' }: { sign: SignId; size?: keyof typeof WIDTH }) {
  return (
    <span className="relative block aspect-video overflow-hidden bg-slate-200">
      <Image src={`/images/diagnostico/${sign}-${WIDTH[size]}.webp`} alt={`Ejemplo creado con IA: ${getSignLabel(sign)}`}
        fill sizes={size === 'card' ? '(max-width: 640px) 50vw, 360px' : '(max-width: 1024px) 100vw, 420px'} className="object-cover" />
    </span>
  );
}
