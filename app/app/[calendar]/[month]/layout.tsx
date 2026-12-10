import { type PropsWithChildren, Suspense } from "react";
import { notFound } from 'next/navigation';
import { requireSession, getOneCalendar } from '@/lib/dal';
import { dateToNums, getMonthRange } from '@/lib/helpers';
import CalendarProvider from "@/app/components/providers/CalendarProvider";
import Header from '@/app/components/Header';
import { MonthSkeleton } from '@/app/components/skeleton/MonthSkeleton';

type CalendarLayoutProps = PropsWithChildren & { params: Promise<{calendar: string, month: string}> }

export default async function CalendarLayout({ params, children }: CalendarLayoutProps) {
    return (
        <Suspense fallback={<MonthSkeleton showHeader={true} />}>
            <CalendarLoader params={params}>
                { children }
            </CalendarLoader>
        </Suspense>
    )
}

async function CalendarLoader({ params, children }: CalendarLayoutProps) {
    const { calendar, month } = await params;

    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
        notFound();
    }

    const [initYear, initMonth] = dateToNums(month)
    const session = await requireSession();

    const currentCalendar = await getOneCalendar(session.user.id, calendar, getMonthRange(initYear, initMonth));

    if (!currentCalendar) {
        notFound();
    };

    return (
        <CalendarProvider
            slug={calendar}
            defaultYear={initYear}
            defaultMonth={initMonth - 1}
            initialData={currentCalendar}
        >
            <Header user={currentCalendar.user} />
            { children }
        </CalendarProvider>
    );
}
