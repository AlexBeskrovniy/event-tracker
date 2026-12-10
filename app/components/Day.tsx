'use client';

import dayjs from 'dayjs';
import Link from 'next/link';
import { useState } from 'react';
import { Event } from '@/db/schema';
import { iconsStrokeWidth } from '@/lib/constants';
import EventCard from '@/app/components/EventCard';
import EventFormModal, { type EventFormModalState } from '@/app/components/EventFormModal';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';
import { ChevronLeft } from 'lucide-react';

type DayProps = {
    monthParam: string;
    dayParam: string;
}

export default function Day({ monthParam, dayParam }: DayProps) {
    const { calendar } = useCalendarContext();
    const date = `${monthParam}-${dayParam}`
    const [modalState, setModalState] = useState<EventFormModalState>({
        isOpen: false,
        defaultData: { date },
        mode: 'create'
    });

    if (!calendar) return null;

    const dayEvents = calendar.events.filter((event: Partial<Event>) => (event.date === date));
    const DATE = dayjs(date).format('MMMM D dddd, YYYY');

    return (
        <>
            <div className='flex-between py-8'>
                <Link 
                    href={`/app/${calendar.slug}/${monthParam}`}
                    className='flex-center gap-2 text-foreground cursor-pointer hover:opacity-65'
                >
                    <ChevronLeft className='size-4' strokeWidth={iconsStrokeWidth} />
                    <span className='underline underline-offset-4'>Back</span>
                </Link>
                <h4>{DATE}</h4>
            </div>
            <div className='flex flex-col gap-2'>
                {dayEvents.length > 0 ? (
                    dayEvents.map((event) => (
                        <EventCard key={event.id} event={event} setModalState={setModalState} />
                    ))
                ) : (
                    <h1>No data</h1>
                )}
            </div>

            <EventFormModal modalState={modalState} setModalState={setModalState} />
        </>
    );
}

