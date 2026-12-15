import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { io } from 'next/cache';
import { getCalendars } from '@/lib/dal';
import { getCurrentMonthParam } from '@/lib/helpers';

export default function DefaultCalendarRedirect() {
    return (
        <Suspense fallback={null}>
            <RedirectToDefault />
        </Suspense>
    );
}

async function RedirectToDefault(): Promise<null> {
    await io();
    const { calendars } = await getCalendars();

    if (calendars.length === 0) {
        redirect('/app');
    }

    const defaultCalendar = calendars.find((c) => c.slug === 'personal') ?? calendars[0];

    redirect(`/app/c/${defaultCalendar.slug}/${getCurrentMonthParam()}`);
}
