import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { getCalendars } from '@/lib/dal';
import { iconsStrokeWidth } from '@/lib/constants';
import CreateCalendar from '@/app/components/CreateCalendar';
import Header from '@/app/components/Header';
import CalendarForm from '@/app/components/CalendarForm';
import DeleteCalendar from '@/app/components/DeleteCalendar';
import { getCurrentMonthParam } from '@/lib/helpers';

export default async function App() {
    const { calendars, user } = await getCalendars();

    return (
        <div className='flex min-h-screen flex-col'>
            <Header user={user} />

            {calendars.length > 0 ? (
                <main className='mx-auto w-full max-w-2xl flex-1 py-8 text-left sm:py-12'>
                    <div className='mb-6 flex flex-col gap-1 sm:mb-8'>
                        <h1 className='text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
                            Your Calendars
                        </h1>
                        <p className='text-sm text-muted'>
                            Choose a calendar to view your schedule
                        </p>
                    </div>

                    <ul className='flex flex-col gap-3'>
                        {calendars.map((calendar) => {
                            const isDefault = calendar.slug === 'personal';

                            return (
                                <li key={calendar.id} className='flex-center gap-8'>
                                    <Link
                                        href={`/app/c/${calendar.slug}/${getCurrentMonthParam()}`}
                                        className='group flex grow items-center gap-4 border border-border bg-card p-4 shadow-card transition-all duration-150 hover:border-border-hover hover:bg-hover/40 hover:shadow-card-hover'
                                    >
                                        <div
                                            className={[
                                                'flex-center size-11 shrink-0 rounded-xl border border-border transition-colors',
                                                isDefault
                                                    ? 'bg-accent text-success'
                                                    : 'bg-hover text-muted group-hover:text-foreground',
                                            ].join(' ')}
                                        >
                                            <Calendar
                                                className="size-5"
                                                strokeWidth={iconsStrokeWidth}
                                            />
                                        </div>

                                        <div className='flex min-w-0 flex-1 flex-col gap-1'>
                                            <div className='flex flex-wrap items-center gap-2'>
                                                <span className='truncate text-[15px] font-semibold text-foreground'>
                                                    {calendar.name}
                                                </span>

                                                {isDefault && (
                                                    <span className='inline-flex items-center rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-semibold text-success'>
                                                        Default
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <ArrowRight
                                            className='size-4 shrink-0 text-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-foreground'
                                            strokeWidth={iconsStrokeWidth}
                                        />
                                    </Link>
                                    <DeleteCalendar id={calendar.id} name={calendar.name} />
                                </li>
                            );
                        })}
                    </ul>
                    <div className='my-6 flex flex-col gap-1 sm:mb-8'>
                        <p className='text-sm text-muted'>
                            Or create the new one
                        </p>
                        <CalendarForm />
                    </div>
                </main>
            ) : (
                <main className='flex-center flex-1 py-12'>
                    <CreateCalendar />
                </main>
            )}
        </div>
    );
}