'use client'

import dayjs from 'dayjs'
import { Event } from '@/db/schema';
import { numsToDate } from '@/lib/helpers';
import Cell from '@/app/components/Cell';
import WeekBar from '@/app/components/WeekBar';
import MonthSwitcher from '@/app/components/MonthSwitcher';
import EventFormModal from '@/app/components/EventFormModal';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';

const initDay = dayjs().get('date');

export default function Month() {
    const {
        year,
        month,
        calendar,
        isPending,
    } = useCalendarContext();

    const formDefaultDate = numsToDate(year, month, initDay);

    if (!calendar) return;

    const { events } = calendar;
    const DAYS_IN_MONTH = dayjs().month(month).daysInMonth();
    const selectedMonthTitle = dayjs().month(month).year(year).format('MMMM YYYY');
    const isCurrentMonthAndYear = month === dayjs().get('month') && year === dayjs().get('year');
    const TODAY = dayjs().get('date');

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
                isToday={i === TODAY && isCurrentMonthAndYear}
                hasData={hasData}
            />);
    }

    return (
        <>
            <h1>{ calendar.user?.name } - { calendar.slug } calendar</h1>
            <h3 className='mb-8'>{ selectedMonthTitle }</h3>
            {isPending && <h1>...Loading...</h1>}
                <WeekBar />
                <div className='grid gap-1 grid-cols-7 grid-rows-6'>
                    { dayCells }
                </div>
                <div className='my-8'>
                    <MonthSwitcher />
                </div>

                <EventFormModal formDefaultDate={formDefaultDate} />
        </>
    );
}