import Link from 'next/link';
import {
    ArrowRight,
    CalendarDays,
    Check,
    CheckCircle2,
    Flag,
} from 'lucide-react';
import Header from '@/app/components/Header';
import PriorityBadge from '@/app/components/PriorityBadge';
import { type EventPriority } from '@/lib/types';
import { iconsStrokeWidth } from '@/lib/constants';

const PREVIEW_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const DAYS_WITH_EVENTS = new Set([2, 6, 11, 14, 19, 22, 27]);
const ACTIVE_PREVIEW_DAY = 14;

const PREVIEW_EVENTS: {
    title: string;
    description: string;
    priority: EventPriority;
    completed: boolean;
}[] = [
    {
        title: 'Dentist appointment',
        description: 'Annual checkup at 3:00 PM — bring insurance card and arrive 10 minutes early.',
        priority: 'high',
        completed: false,
    },
    {
        title: 'Book weekend train tickets',
        description: 'Compare morning departure times and reserve window seats.',
        priority: 'medium',
        completed: true,
    },
    {
        title: 'Pick up groceries',
        description: 'Coffee beans, fresh fruit, olive oil, and ingredients for dinner.',
        priority: 'low',
        completed: false,
    },
]

const FEATURES = [
    {
        icon: CalendarDays,
        title: 'Month & Day Views',
        description: 'See your whole month at a glance, spot busy days immediately, and drill into any date for details.',
    },
    {
        icon: Flag,
        title: 'Clear Priorities',
        description: 'Tag events as Low, Medium, or High so important work stands out without cluttering your schedule.',
    },
    {
        icon: CheckCircle2,
        title: 'Fast Daily Tracking',
        description: 'Add, edit, delete, and check off events in seconds with instant updates and a distraction-free dark UI.',
    },
];

export default function Home() {
    return (
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 sm:px-6">
            <Header user={null} />

            <main className="flex flex-1 flex-col gap-16 py-12 sm:gap-20 sm:py-16">
                {/* Hero */}
                <section className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-muted">
                        <span className="size-1.5 rounded-full bg-success" />
                        Personal Calendar &amp; Event Tracker
                    </span>

                    <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
                        Plan your month.
                        <br />
                        <span className="text-accent-gradien">Focus on today.</span>
                    </h1>

                    <p className="max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                        A minimal, fast event tracker to organize your calendar, prioritize what matters, and check off daily tasks without the noise.
                    </p>
                </section>

                {/* Static App Preview (mirrors real Month + Day cards) */}
                <section
                    aria-label="Application preview"
                    className="grid grid-cols-1 gap-6 text-left lg:grid-cols-[1.15fr_1fr]"
                >
                    {/* Card 1: Month view */}
                    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card">
                        <div className="flex-between border-b border-border pb-3">
                            <h2 className="text-sm font-semibold text-foreground">Month view</h2>
                            <span className="text-xs text-muted">January 2027</span>
                        </div>

                            <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-xl border border-border bg-bg p-3">
                                <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-muted">
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                                        <div key={d} className="bg-accent/60 py-1.5">
                                            {d}
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                                    {PREVIEW_DAYS.map((day) => {
                                        // Jan 1, 2027 is Friday (0-indexed Mon=0..Sun=6 -> col 4)
                                        const col = (day + 3) % 7;
                                        const isWeekend = col === 5 || col === 6;
                                        const isActive = day === ACTIVE_PREVIEW_DAY;
                                        const hasEvent = DAYS_WITH_EVENTS.has(day);

                                        return (
                                            <div
                                                key={day}
                                                className={['relative flex-center h-9 border border-border first:col-start-5',
                                                isActive
                                                    ? 'bg-accent font-semibold text-foreground'
                                                : isWeekend
                                                    ? 'bg-card text-muted'
                                                    : 'bg-surface text-muted',
                                                ].join(' ')}
                                            >
                                                {day}
                                                {hasEvent && (
                                                    <span className="absolute right-1 top-1 size-1.5 rounded-full bg-prio-medium-dot" />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                    {/* Card 2: Day view */}
                    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card">
                        <div className="flex-between border-b border-border pb-3">
                            <h2 className="text-sm font-semibold text-foreground">Day view</h2>
                            <span className="text-xs text-muted">January 14, Thursday</span>
                        </div>

                        <div className="flex flex-1 flex-col justify-center gap-2.5">
                            {PREVIEW_EVENTS.map((ev) => (
                                <div
                                    key={ev.title}
                                    className={[
                                        'flex items-center gap-3 border border-border px-3.5 py-3',
                                        ev.completed ? 'bg-card-done' : 'bg-card shadow-card',
                                    ].join(' ')}
                                >
                                    <span
                                        className={[
                                            'rounded-full',
                                            ev.completed
                                                ? 'border-success bg-success text-white'
                                                : 'border-checkbox-border bg-transparent',
                                            ].join(' ')}
                                    >
                                        {ev.completed && (
                                            <Check className="size-3" strokeWidth={2.2} />
                                        )}
                                    </span>

                                    <div
                                        className={[
                                            'flex min-w-0 flex-1 flex-col gap-1',
                                            ev.completed ? 'opacity-50' : 'opacity-100',
                                        ].join(' ')}
                                    >
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span
                                                className={[
                                                    'text-sm font-medium text-foreground',
                                                    ev.completed && 'line-through',
                                                ]
                                                    .filter(Boolean)
                                                    .join(' ')}
                                            >
                                                {ev.title}
                                            </span>
                                            <PriorityBadge priority={ev.priority} />
                                        </div>
                                        <p className="line-clamp-1 text-xs text-muted">
                                            {ev.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Feature Highlights */}
                <section className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
                    {FEATURES.map(({ icon: Icon, title, description }) => (
                        <div
                            key={title}
                            className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-hover"
                        >
                            <div className="flex-center size-9 rounded-lg border border-border bg-card text-success">
                                <Icon className="size-4" strokeWidth={iconsStrokeWidth} />
                            </div>
                            <h2 className="text-sm font-semibold text-foreground">{title}</h2>
                            <p className="text-xs leading-relaxed text-muted">{description}</p>
                        </div>
                    ))}
                </section>

                {/* Bottom Card */}
                <section className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface px-6 py-10 text-center">
                    <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
                        Ready to organize your schedule?
                    </h2>
                    <p className="max-w-md text-sm text-muted">
                        Sign up with email or Google and create your personal calendar in seconds.
                    </p>
                    <Link
                        href="/auth/signup"
                        className="mt-1 flex-center gap-2 button"
                    >
                        Create free account
                        <ArrowRight className="size-4" strokeWidth={iconsStrokeWidth} />
                    </Link>
                </section>
            </main>

            <footer className="border-t border-border py-6 text-center text-xs text-muted">
                <p className='mb-4'>Event Tracker — Built with Next.js 16, Drizzle &amp; Neon</p>
                <Link
                    href="/privacy"
                    className='text-xs text-muted underline underline-offset-4 transition-colors hover:text-foreground'
                >
                    Privacy Policy
                </Link>
            </footer>
        </div>
    );
}
