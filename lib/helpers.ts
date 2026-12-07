import dayjs from 'dayjs';
import { type DateRange } from '@/lib/types';

// Normalize dayjs and native Date 0-based month value for visible parts of the app
export function displayedMonth(month: number): number {
    return month + 1;
}

// Returned date string YYYY-MM-DD
export function numsToDate(y: number, m: number, d: number, fixMonthToDisplay: boolean = true): string{
    const month = (fixMonthToDisplay ? displayedMonth(m) : m).toString().padStart(2, '0');
    const day = d.toString().padStart(2, '0');

    return `${y}-${month}-${day}`;
}

// Receives date string YYYY-MM-DD
export function dateToNums(date: string): number[] {
    return date.split('-').map(Number);
}

export function getMonthRange(year: number, month: number): DateRange {
    // Receives 1-index based month
    const start = numsToDate(year, month, 1, false);

    const nextYear = month === 12 ? year + 1 : year;
    const nextMonth = month === 12 ? 1 : month + 1;

    const end = numsToDate(nextYear, nextMonth, 1, false);

    return { start, end };
}

export function getCurrentMonthParam() {
    const initYear = dayjs().year();
    const initMonth = dayjs().month();

    return `${initYear}-${displayedMonth(initMonth).toString().padStart(2, '0')}`
}
