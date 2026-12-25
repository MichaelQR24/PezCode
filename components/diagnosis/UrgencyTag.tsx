import { AlertTriangle, Clock, Eye, type LucideIcon } from 'lucide-react';
import type { Urgency } from '@/lib/diagnosis';

const URGENCY_STYLE: Record<Urgency, { label: string; Icon: LucideIcon; box: string }> = {
  hoy: { label: 'Actúa hoy', Icon: AlertTriangle, box: 'bg-red-50 border-red-300 text-red-900' },
  pronto: { label: 'Actúa en estos días', Icon: Clock, box: 'bg-amber-50 border-amber-300 text-amber-950' },
  observa: { label: 'Obsérvalo con calma', Icon: Eye, box: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
};

export default function UrgencyTag({ urgency }: { urgency: Urgency }) {
  const { label, Icon, box } = URGENCY_STYLE[urgency];
  return <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-sm font-bold whitespace-nowrap ${box}`}><Icon className="w-4 h-4" aria-hidden="true" />{label}</span>;
}
