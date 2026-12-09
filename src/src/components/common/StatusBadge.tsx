import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { ModerationStatus } from '../../types/portal';

interface StatusBadgeProps {
  status: ModerationStatus;
}

const STATUS_MAP: Record<
  ModerationStatus,
  { label: string; textClass: string; bgClass: string; Icon: typeof CheckCircle2 }
> = {
  approved: {
    label: 'Approved',
    textClass: 'text-emerald-800',
    bgClass: 'bg-emerald-50 border-emerald-200',
    Icon: CheckCircle2,
  },
  pending: {
    label: 'Pending',
    textClass: 'text-amber-800',
    bgClass: 'bg-amber-50 border-amber-200',
    Icon: Clock,
  },
  rejected: {
    label: 'Rejected',
    textClass: 'text-red-800',
    bgClass: 'bg-red-50 border-red-200',
    Icon: XCircle,
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const cfg = STATUS_MAP[status];
  const Icon = cfg.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${cfg.bgClass} ${cfg.textClass}`}
    >
      <Icon size={12} aria-hidden="true" />
      <span>{cfg.label}</span>
    </span>
  );
}
