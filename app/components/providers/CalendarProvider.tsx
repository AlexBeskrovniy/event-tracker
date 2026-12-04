'use client';

import { useState, createContext, useContext, useTransition, type PropsWithChildren } from "react";
import { getCurrentMonthData } from "@/app/actions/calendars";
import { deleteEvent, createEvent } from "@/app/actions/events";
import { type CalendarDTO } from '@/lib/dal';
import { ChangeMonthFunc } from "@/lib/types";

type CalendarContextType = {
    year: number;
    month: number;
    calendar: CalendarDTO;
    isPending: boolean;
    changeMonth: ChangeMonthFunc;
    deleteEventHandler: any;
    addEventHandler: any;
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
            try {
                const {calendar: updatedData} =  await getCurrentMonthData(slug, nextYear, nextMonth);
                setCalendar(updatedData);
            
            } catch (err) {
                console.error(err)
            }
        });
    }

    const addEventHandler = async (formData: FormData) => {
        startTransition(async () => {
            try {
                const result = await createEvent(formData);

                if (!result.success) {
                    throw new Error(result.error || 'Failed to create event')
                }

                const {calendar: updatedData} =  await getCurrentMonthData(slug, year, month);
                setCalendar(updatedData);

            } catch (err) {
                console.error(err);
            }
        })
    }

    const deleteEventHandler = async (id: string) => {
        startTransition(async () => {
            try {
                const result = await deleteEvent(id)

                if (!result.success) {
                    throw new Error(result.error || 'Failed to delete event')
                }
                
                const {calendar: updatedData} =  await getCurrentMonthData(slug, year, month);
                setCalendar(updatedData);
            
            } catch (err) {
                console.error(err)
            }
        });

    }

    return ( 
        <CalendarContext value={{
            year,
            month,
            calendar: calendar,
            isPending,
            changeMonth,
            deleteEventHandler,
            addEventHandler
        }}>
            { children }
        </CalendarContext>
    );
}

