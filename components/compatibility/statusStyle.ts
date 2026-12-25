import { CircleCheck, CircleX, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { CompatibilityStatus } from '@/lib/compatibility';

interface StatusStyle {
  /** Veredicto sobre la pareja. */
  verdict: string;
  /** Nombre del grupo en la lista de compañeros. */
  listLabel: string;
  box: string;
  iconClass: string;
  Icon: LucideIcon;
}

export const STATUS_STYLE: Readonly<Record<CompatibilityStatus, StatusStyle>> = {
  success: { verdict: 'Sí, pueden vivir juntos', listLabel: 'Se llevan bien', box: 'bg-emerald-50 border-emerald-200 text-emerald-950', iconClass: 'text-emerald-700', Icon: CircleCheck },
  warning: { verdict: 'Sí, pero con cuidado', listLabel: 'Con cuidado', box: 'bg-amber-50 border-amber-300 text-amber-950', iconClass: 'text-amber-700', Icon: TriangleAlert },
  error: { verdict: 'No, no los juntes', listLabel: 'No los juntes', box: 'bg-rose-50 border-rose-200 text-rose-950', iconClass: 'text-rose-700', Icon: CircleX },
};

export const STATUS_ORDER: readonly CompatibilityStatus[] = ['success', 'warning', 'error'];
