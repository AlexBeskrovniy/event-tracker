import { type EventPriority } from '@/lib/types';
// import { CSSProperties } from 'react';
//
// type PriorityBadgeProps = {
//     priority: EventPriority;
// }
//
// interface BadgeCustomCSSProps extends CSSProperties {
//     '--badge-bg': EventPriority
// }
//
// // Find better shades
// const colorsMap = {
//     low: 'green',
//     medium: 'yellow',
//     high: 'red'
// }
//
// export default function PriorityBadge({ priority }: PriorityBadgeProps) {
//     return (
//         <div
//             className={`absolute top-2 right-2 text-md font-bold px-1.5 rounded-md bg-(--badge-bg) text-(--text-color)`}
//             style={{'--badge-bg': colorsMap[priority]} as BadgeCustomCSSProps}
//         >
//             {priority.toUpperCase()}
//         </div>
//     );
// }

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
