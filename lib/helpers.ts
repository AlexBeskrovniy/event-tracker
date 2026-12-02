import { z } from 'zod';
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
export function dateToNums(date: string): [number, number, number] | null {
    const isoDate = z.iso.date();
    try {
        isoDate.parse(date);
        const [y, m, d] = date.split('-');
        
        return [Number(y), Number(m), Number(d)];
    } catch (err) {
        console.error(err)
        return null;
    }
}

export function getMonthRange(year: number, month: number): DateRange {
    // month is 0-indexed so normalize it here using displayedMonth inside numsToDate (1 = January, 12 = December)
    const start = numsToDate(year, month, 1);

    const nextYear = month === 11 ? year + 1 : year;
    const nextMonth = month === 11 ? 0 : month + 1;

    const end = numsToDate(nextYear, nextMonth, 1);

    return { start, end };
}
