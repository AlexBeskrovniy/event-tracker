import { cache } from 'react';
import { cacheLife, cacheTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/db/drizzle';
import { type Event, events } from '@/db/schema';
import { auth } from '@/lib/auth/server';
import { type DateRange } from '@/lib/types';
import { eq } from 'drizzle-orm';

export type CalendarDTO = {
    id: string;
    name: string;
    slug: string;
    userId: string;
    user: {
        name: string;
        email: string;
        image: string | null;
    } | null;
    events: Omit<Event, 'createdAt' | 'updatedAt'>[];
} | undefined

export const verifySession = cache(async () => {
    const { data: session } = await auth.getSession();
    
    return session ?? null
});

export async function requireSession() {
    const session = await verifySession();

    if (!session?.user) {
        redirect('/auth/signin');
    }

    return session;
}

export async function getCalendars() {
    const session = await requireSession();

    try {
        const result = await db.query.calendars.findMany({
            where: {
                userId: session.user.id
            },
            orderBy: {
                createdAt: 'desc'
            }
        })

        return {
            calendars: result,
            user: session.user
        }
    } catch (err) {
        console.error('Error fetching calendars:', err)
        throw new Error('Failed to fetch calendars')
    }
}

export async function getOneCalendar(userId: string, slug: string, range: DateRange) {
    'use cache'
    cacheTag('calendar');
    cacheLife('minutes');
    try {
        const result: CalendarDTO = await db.query.calendars.findFirst({
            where: {
                userId,
                slug
            },
            columns: {
                createdAt: false,
                updatedAt: false
            },
            with: {
                user: {
                    columns: {
                        name: true,
                        email: true,
                        image: true
                    }
                },
                events: {
                    where: {
                        date: {
                            gte: range.start,
                            lt: range.end
                        }
                    }
                }
            }
        })
        console.log(result);
        return result;
        
    } catch (err) {
        console.error('Error finding calendar', err);
        throw new Error('Failed to fetch calendar');
    }
}

export async function deleteOneEvent(eventId: string) {
    'use cache'
    cacheTag('calendar');
    cacheLife('minutes');

    try {
        await db.delete(events).where(eq(events.id, eventId))

    } catch (err) {
        console.error('Error deleting event', err);
        throw new Error('Failed to delete event');
    }
}

export async function updateOneEvent(eventId: string, data: Partial<Event>) {
    'use cache'
    cacheTag('calendar');
    cacheLife('minutes');

    try {
        await db.update(events).set({...data}).where(eq(events.id, eventId))

    } catch (err) {
        console.error('Error deleting event', err);
        throw new Error('Failed to update event');
    }
}

// export async function getEvents(calendarId: string, date: string) {
//     try {
//         const result = await db.query.events.findMany({
//             where: {
//                 calendarId,
//                 date
//             }
//         })
//
//         return result;
//     } catch (err) {
//         console.error('Error fetching events', err);
//         throw new Error('Failed to fetch events');
//     }
//
// }
//
// export async function getOneEvent(id: string) {
//     try {
//         const result = await db.query.events.findFirst({
//             where: {
//                 id
//             }
//         });
//
//         return result;
//     } catch (err) {
//         console.error('Error finding calendar', err);
//         throw new Error('Failed to fetch event');
//     }
// }