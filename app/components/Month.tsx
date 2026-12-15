'use client'

import dayjs from 'dayjs'
import { useState } from 'react';
import { Event } from '@/db/schema';
import { numsToDate } from '@/lib/helpers';
import Cell from '@/app/components/Cell';
import WeekBar from '@/app/components/WeekBar';
import MonthSwitcher from '@/app/components/MonthSwitcher';
import EventFormModal, { type EventFormModalState } from '@/app/components/EventFormModal';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';

export default function Month() {
    const {
        year,
        month,
        calendar,
    } = useCalendarContext();

    const now = dayjs();
    const TODAY = now.date();
    const monthStart = dayjs(new Date(year, month, 1));
    const DAYS_IN_MONTH = monthStart.daysInMonth();
    const formDefaultDate = numsToDate(year, month, Math.min(TODAY, DAYS_IN_MONTH));

    const [modalState, setModalState] = useState<EventFormModalState>({
        isOpen: false,
        defaultData: {
            date: formDefaultDate
        },
        mode: 'create'
    });

    if (!calendar) return null;

    const { events } = calendar;
    const selectedMonthTitle = monthStart.format('MMMM YYYY');
    const isCurrentMonthAndYear = month === now.month() && year === now.year();

    const dayCells = [];
    for (let i = 1; i <= DAYS_IN_MONTH; i++) {
        const hasData = events.length > 0 && !!events.find((event: Partial<Event>) => {;
            const dayDisplayedDate = numsToDate(year, month, i);
            return event.date === dayDisplayedDate;
        });

        dayCells.push(
            <Cell
                key={i}
                day={i}
                month={month}
                year={year}
                calendar={calendar.slug}
                isToday={i === TODAY && isCurrentMonthAndYear}
                hasData={hasData}
            />);
    }

    return (
        <>
            <div className='flex-between py-8'>
                <h1 className='font-extrabold first-letter:uppercase text-accent-gradient'>{ calendar.slug.replaceAll('-', ' ') }</h1>
                <h3>{ selectedMonthTitle }</h3>
            </div>
            <WeekBar />
            <div className='grid gap-1 grid-cols-7 grid-rows-6'>
                { dayCells }
            </div>
            <div className='my-8'>
                <MonthSwitcher />
            </div>

            <EventFormModal { ...{modalState, setModalState} } />
        </>
    );
}