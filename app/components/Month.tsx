'use client'

import dayjs from 'dayjs'
import { useState } from 'react';
import { numsToDate } from '@/lib/helpers';
import Cell from '@/app/components/Cell';
import WeekBar from '@/app/components/WeekBar';
import Navigation from '@/app/components/Nav';
import EventForm from '@/app/components/EventForm';
import Dialog from '@/app/components/ui/Dialog';
import Icon, { Icons } from '@/app/components/ui/Icon';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';
import { Event } from '@/db/schema';

// const initMonth = dayjs().month();
// const initYear = dayjs().year();
const initDay = dayjs().get('date');

// const formDefaultDate = numsToDate(initYear, initMonth, initDay);

export default function Month() {
    const {
        year,
        month,
        calendar,
        isPending,
        changeMonth
    } = useCalendarContext();

    // const [month, setMonth] = useState<number>(initMonth);
    // const [year, setYear] = useState<number>(initYear);
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);
    const formDefaultDate = numsToDate(year, month, initDay);

    // const changeMonth = (dir: number) => {
    //     if (month === 0 && dir === -1) {
    //       setYear(year - 1);
    //       setMonth(11);
    //       return;
    //     }
    //
    //     if (month === 11 && dir === 1) {
    //       setYear(year + 1);
    //       setMonth(0);
    //       return;
    //     }
    //     setMonth(month + dir);
    // }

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
            <h3 className='mb-8'>{ selectedMonthTitle }</h3>
            <h1>{ calendar.slug }</h1>
            <h1>{ calendar.user?.name }</h1>
            {isPending && <h1>...Loading...</h1>}
            <div className='app-container'>
                <WeekBar />
                <div className='grid gap-1 grid-cols-7 grid-rows-6'>
                    { dayCells }
                </div>
                <div className='my-8'>
                    <Navigation />
                </div>
            </div>

            <button
                className='size-12 bg-(--accent) flex-center mx-auto cursor-pointer fixed bottom-0 w-full'
                onClick={() => setDialogOpen(true)}
            >
                <Icon id={Icons.PLUS} />
            </button>
            <Dialog isOpen={dialogOpen} setOpen={setDialogOpen} closeBtn>
                <EventForm defaultDate={formDefaultDate} />
            </Dialog>
        </>
    );
}