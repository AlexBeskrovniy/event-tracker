'use client';

import dayjs from 'dayjs'
import Link from 'next/link';
import { CSSProperties } from 'react';
import { displayedMonth } from '@/lib/helpers';

type CellProps = {
    day: number;
    month: number;
    year: number;
    calendar: string;
    isToday: boolean;
    hasData: boolean;
}

interface CellCustomCSSProps extends CSSProperties {
    '--grid-start-position': number;
}

export default function Cell({ day, month, year, calendar, isToday, hasData }: CellProps) {
    const activeClass = isToday ? 'cell--active' : '';
    const filledClass = hasData ? 'cell--filled': '';
    
    const dayObj = new Date(year, month, day);

    const dayIndex = dayjs(dayObj).day();
    // Handling 'Sunday' and 'Saturday'
    const holidayClass = dayIndex === 6 || dayIndex === 0 ? 'cell--holiday' : '';
    
    // || 7 - because of 'Sunday' dayjs index === 0
    const monthFirstDayPosition = day === 1 ? dayIndex || 7 : null;

    const dayPageURL = `/app/c/${calendar}/${year}-${displayedMonth(month).toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`;
    
    const classes = `cell ${holidayClass} ${activeClass} ${filledClass}`;

    return (
        <div
            className={`relative text-foreground place-items-center py-4 cursor-pointer first:col-start-(--grid-start-position) border border-border hover:border-hover ${classes}`}
            style={monthFirstDayPosition ? {'--grid-start-position': monthFirstDayPosition} as CellCustomCSSProps : {}}>
            <Link href={dayPageURL} className='abs-full'></Link>
            <span>{day}</span>
        </div>
    );
}

