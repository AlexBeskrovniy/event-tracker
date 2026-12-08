import { type EventPriority } from '@/lib/types';

const PRIORITY_CONFIG: Record<
    EventPriority,
    { label: string; badgeClass: string; dotClass: string }
> = {
    low: {
        label: 'Low',
        badgeClass: 'bg-prio-low-bg text-prio-low-text',
        dotClass: 'bg-prio-low-dot',
    },
    medium: {
        label: 'Medium',
        badgeClass: 'bg-prio-medium-bg text-prio-medium-text',
        dotClass: 'bg-prio-medium-dot',
    },
    high: {
        label: 'High',
        badgeClass: 'bg-prio-high-bg text-prio-high-text',
        dotClass: 'bg-prio-high-dot',
    },
}

export default function PriorityBadge({ priority }: { priority: EventPriority }) {
    const { label, badgeClass, dotClass } = PRIORITY_CONFIG[priority]

    return (
        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-[0.01em] ${badgeClass}`}>
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`} />
        {label}
        </span>
    )
}
