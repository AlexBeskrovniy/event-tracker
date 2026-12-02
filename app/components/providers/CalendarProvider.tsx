'use client';

import { useState, createContext, useContext, useTransition, type PropsWithChildren } from "react";
import { getCurrentMonthData } from "@/app/actions/calendars";
import { type CalendarDTO } from '@/lib/dal';
import { ChangeMonthFunc } from "@/lib/types";

type CalendarContextType = {
    year: number;
    month: number;
    calendar: CalendarDTO;
    isPending: boolean;
    changeMonth: ChangeMonthFunc;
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

export default function CalendarProvider({ slug, initialData, defaultMonth, defaultYear, children }: PropsWithChildren<CalendarContextProps>) {
    const [year, setYear] = useState(defaultYear);
    const [month, setMonth] = useState(defaultMonth);
    const [calendar, setCalendar] = useState<CalendarDTO>(initialData);
    const [isPending, startTransition] = useTransition();

    const changeMonth = (dir: 1 | -1) => {
        const nextYear = month === 0 && dir === -1
            ? year - 1
            : month === 11 && dir === 1
                ? year + 1
                : year

        const nextMonth = month === 0 && dir === -1
                ? 11
                : month === 11 && dir === 1
                    ? 0
                    : month + dir

        setYear(nextYear);
        setMonth(nextMonth);

        startTransition(async () => {
          const { calendar: updatedData } = await getCurrentMonthData(slug, nextYear, nextMonth);
          setCalendar(updatedData);
        });
    }
    return (
        <CalendarContext value={{
            year,
            month,
            calendar,
            isPending,
            changeMonth
        }}>
            { children }
        </CalendarContext>
    );
}

