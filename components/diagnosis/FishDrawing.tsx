import type { ReactNode } from 'react';
import type { SignId } from '@/lib/diagnosis';

const BODY = 'M34 66 C46 42 82 34 112 46 C126 52 136 60 146 64 C136 72 126 80 112 86 C82 98 46 90 34 66 Z';

/** Lo que cada señal añade sobre el pez. El pez mira a la izquierda en un lienzo de 200 × 130. */
const MARKS: Partial<Record<SignId, ReactNode>> = {
  'puntos-blancos': [[62, 56], [74, 50], [88, 54], [100, 60], [70, 68], [84, 72], [98, 76], [112, 66], [122, 60], [160, 52], [164, 74], [92, 32]]
    .map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#fff" stroke="#94a3b8" strokeWidth="0.6" />),
  'polvo-dorado': Array.from({ length: 60 }, (_, i) => <circle key={i} cx={58 + (i * 17) % 70} cy={48 + (i * 11) % 36} r="1.3" fill="#fef08a" stroke="#a16207" strokeWidth="0.35" />),
  algodon: <g fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.7"><circle cx="96" cy="50" r="7" /><circle cx="105" cy="54" r="6" /><circle cx="88" cy="55" r="5" /><path d="M88 46 l-4 -8 M97 43 l0 -9 M106 47 l5 -7" stroke="#e2e8f0" strokeWidth="1.6" /></g>,
  'capa-gris': <path d={BODY} fill="#94a3b8" opacity="0.62" />,
  'mancha-lomo': <path d="M76 42 C86 38 104 41 114 48 C108 62 86 62 76 42 Z" fill="#f1f5f9" opacity="0.92" />,
  herida: <g><ellipse cx="100" cy="68" rx="10" ry="7" fill="#b91c1c" /><ellipse cx="100" cy="68" rx="5" ry="3.4" fill="#fecaca" /></g>,
  verrugas: <g fill="#fbcfe8" stroke="#be185d" strokeWidth="0.8"><circle cx="116" cy="44" r="5" /><circle cx="123" cy="48" r="4.4" /><circle cx="118" cy="51" r="4" /><circle cx="110" cy="48" r="3.6" /></g>,
  hilos: <g><circle cx="96" cy="84" r="4" fill="#dc2626" /><path d="M96 84 q5 9 0 17 q-4 7 1 12" fill="none" stroke="#f8fafc" strokeWidth="2.6" strokeLinecap="round" /></g>,
  discos: <g><ellipse cx="94" cy="56" rx="9" ry="7.5" fill="#a3b18a" stroke="#3f4f2f" strokeWidth="1" /><circle cx="91" cy="54" r="1.2" fill="#1f2937" /><circle cx="97" cy="54" r="1.2" fill="#1f2937" /><path d="M94 63 v5" stroke="#3f4f2f" strokeWidth="1.4" /></g>,
  'aletas-borde': <g fill="none" strokeLinecap="round" strokeWidth="3"><path d="M176 38 Q168 64 176 92" stroke="#dc2626" /><path d="M78 24 Q98 18 116 30" stroke="#dc2626" /></g>,
  'pelusa-boca': <g fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.7"><circle cx="33" cy="64" r="5.5" /><circle cx="31" cy="70" r="4.5" /><circle cx="38" cy="60" r="4" /></g>,
  agujeros: <g fill="#7f1d1d" stroke="#fecaca" strokeWidth="0.9"><circle cx="50" cy="51" r="2.6" /><circle cx="58" cy="48" r="2.2" /><circle cx="44" cy="57" r="2" /><circle cx="64" cy="53" r="2" /></g>,
  'escamas-levantadas': [[70, 48], [82, 44], [94, 44], [106, 48], [70, 60], [82, 58], [94, 58], [106, 60], [70, 74], [82, 74], [94, 74], [106, 72]]
    .map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y} l10 -4 l-3 9 z`} fill="#fdba74" stroke="#9a3412" strokeWidth="0.9" />),
  'caca-blanca': <path d="M108 88 q6 10 0 18 q-6 8 3 14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />,
  branquias: <path d="M66 50 Q76 66 66 82 Q60 66 66 50 Z" fill="#b91c1c" />,
};

const POSES = { 'de-lado': 'rotate(180 90 66)', flota: 'translate(0 -26)', quieto: 'translate(0 26)', boquea: 'translate(-2 -12) rotate(38 90 66)', 'se-frota': 'translate(0 20) rotate(-24 90 66)' } as const;
type PoseSign = keyof typeof POSES;
const isPose = (sign: SignId): sign is PoseSign => sign in POSES;

/** Dibujo del pez con las señales marcadas. Es un esquema, no una fotografía de la enfermedad. */
export default function FishDrawing({ signs, label }: { signs: readonly SignId[]; label?: string }) {
  const has = (sign: SignId) => signs.includes(sign);
  const pose = signs.findLast(isPose);
  const finFill = '#f97316';
  const bodyScale = has('delgado') ? 0.62 : 1;
  return (
    <svg viewBox="0 0 200 130" className="block w-full h-auto" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect width="200" height="130" fill="#cfe8f7" />
      <rect width="200" height="9" fill="#eef8ff" />
      <path d="M0 9 q12 -4 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" fill="none" stroke="#60a5fa" strokeWidth="1.6" />
      <path d="M0 119 q30 -5 60 -1 t70 0 t70 -1 V130 H0 Z" fill="#d6b98c" />
      {(has('se-frota') || has('quieto')) && <ellipse cx="66" cy="118" rx="34" ry="11" fill="#78716c" />}
      <g transform={pose && POSES[pose]}>
        <g transform={has('torcido') ? 'skewY(-9) translate(0 13)' : undefined}>
          {has('aletas-rotas')
            ? <path d="M140 64 L176 38 L167 48 L178 52 L165 58 L175 66 L164 70 L178 78 L166 82 L175 93 Z" fill={finFill} />
            : <path d="M140 64 L176 38 Q168 64 176 92 Z" fill={finFill} />}
          {has('aletas-cerradas')
            ? <path d="M72 42 Q98 32 122 50 L112 52 Q92 42 72 42 Z" fill={finFill} />
            : has('aletas-rotas')
              ? <path d="M70 46 L78 24 L84 36 L92 21 L98 36 L108 24 L110 38 L117 32 L118 50 Z" fill={finFill} />
              : <path d="M70 46 L78 24 Q98 18 116 30 L118 50 Z" fill={finFill} />}
          {!has('aletas-cerradas') && !has('panza-hinchada') && <path d="M88 86 L100 106 L112 84 Z" fill={finFill} />}
          <g transform={`translate(0 ${66 * (1 - bodyScale)}) scale(1 ${bodyScale})`}>
            <path d={BODY} fill="#fb923c" />
            {has('panza-hinchada')
              ? <path d="M40 72 C44 108 68 116 88 114 C108 112 120 98 122 80 C94 84 62 82 40 72 Z" fill="#fed7aa" stroke="#c2410c" strokeWidth="1.2" />
              : <path d="M40 74 C56 90 92 94 118 83 C90 84 62 82 40 74 Z" fill="#fed7aa" />}
          </g>
          <path d="M66 50 Q74 66 66 82" fill="none" stroke="#c2410c" strokeWidth="1.8" />
          <path d="M80 68 L98 76 L82 80 Z" fill={has('aletas-cerradas') ? '#fb923c' : finFill} stroke="#c2410c" strokeWidth="0.8" />
          {has('ojos-saltones') && <circle cx="50" cy="60" r="10.5" fill="#fde68a" stroke="#92400e" strokeWidth="1.2" />}
          <circle cx="50" cy="60" r="5.6" fill="#fff" /><circle cx="49" cy="60" r="3" fill="#0f172a" />
          <path d="M35 68 q4 2 7 0" fill="none" stroke="#9a3412" strokeWidth="1.6" strokeLinecap="round" />
          {signs.map((sign) => MARKS[sign] && <g key={sign}>{MARKS[sign]}</g>)}
          {has('respira-rapido') && <g fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round"><path d="M74 54 q7 12 0 24" /><path d="M80 50 q10 16 0 32" /></g>}
        </g>
      </g>
      {(has('boquea') || has('flota')) && <g fill="#fff" stroke="#60a5fa" strokeWidth="1"><circle cx="34" cy="14" r="3" /><circle cx="26" cy="20" r="2.2" /><circle cx="42" cy="17" r="2" /></g>}
      {has('perseguido') && (
        <g transform="translate(150 78)"><path d="M0 14 C8 4 26 2 36 14 C26 26 8 24 0 14 Z" fill="#475569" /><path d="M34 14 L46 5 V23 Z" fill="#475569" /><circle cx="9" cy="11" r="2" fill="#fff" /><path d="M0 14 l9 1" stroke="#fff" strokeWidth="1.4" /><path d="M-4 4 l-7 -4 M-6 14 l-8 0" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" /></g>
      )}
    </svg>
  );
}
