import type { CompatibilityDetail } from '@/lib/compatibility';
import { STATUS_STYLE } from './statusStyle';

/** Explicación de un aspecto, con su color, su icono y qué se puede hacer. */
export default function FactorNote({ detail, title }: { detail: Pick<CompatibilityDetail, 'status' | 'text' | 'tip'>; title?: string }) {
  const { box, Icon, iconClass } = STATUS_STYLE[detail.status];
  return (
    <div data-status={detail.status} className={`flex gap-2.5 rounded-xl border px-3 py-2.5 text-sm leading-relaxed ${box}`}>
      <Icon className={`w-5 h-5 mt-px shrink-0 ${iconClass}`} aria-hidden="true" />
      <div className="min-w-0">
        {title && <h4 className="font-bold">{title}</h4>}
        <p>{detail.text}</p>
        {detail.tip && <p className="mt-1.5"><strong>Qué hacer:</strong> {detail.tip}</p>}
      </div>
    </div>
  );
}
