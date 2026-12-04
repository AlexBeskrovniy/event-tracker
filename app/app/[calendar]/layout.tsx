import dayjs from 'dayjs'
import { io } from 'next/cache';
import { PropsWithChildren } from "react";
import { notFound } from 'next/navigation';
import { requireSession, getOneCalendar } from '@/lib/dal';
import { getMonthRange } from '@/lib/helpers';
import CalendarProvider from "@/app/components/providers/CalendarProvider";
import Header from '@/app/components/Header';


export default async function CalendarLayout({ params, children }: PropsWithChildren & { params: Promise<{calendar: string}> }) {
    const { calendar } = await params;

    await io();
    const session = await requireSession();
    const initYear = dayjs().year();
    const initMonth = dayjs().month();

    const currentCalendar = await getOneCalendar(session.user.id, calendar, getMonthRange(initYear, initMonth));

    if (!currentCalendar) {
        notFound();
    };

    return (
        <CalendarProvider
            slug={calendar}
            defaultYear={initYear}
            defaultMonth={initMonth}
            initialData={currentCalendar}
        >
            <Header user={currentCalendar.user} />
            { children }
        </CalendarProvider>
    );
}
