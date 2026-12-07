'use client';

import { createContext, useContext, type PropsWithChildren } from "react";
import { type CalendarDTO } from '@/lib/dal';

type CalendarContextType = {
    slug: string;
    year: number;
    month: number;
    calendar: CalendarDTO;
}

type CalendarContextProps = {
    slug: string;
    defaultMonth: number;
    defaultYear: number;
    initialData: CalendarDTO;
}

const CalendarContext = createContext<CalendarContextType | null>(null);

export function useCalendarContext() {
    const context = useContext(CalendarContext);
    if (!context) {
        throw new Error('Calendar context data must be provided');
    }

    return context;
}

export default function CalendarProvider({ initialData, defaultMonth, defaultYear, children }: PropsWithChildren<CalendarContextProps>) {
    if (!initialData) return;

    return ( 
        <CalendarContext value={{
            slug: initialData.slug,
            year: defaultYear,
            month: defaultMonth,
            calendar: initialData,
        }}>
            { children }
        </CalendarContext>
    );
}

