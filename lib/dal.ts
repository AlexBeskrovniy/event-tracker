import { cache } from 'react';
import { cacheLife, cacheTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/db/drizzle';
import { calendars, type Event, events } from '@/db/schema';
import { auth } from '@/lib/auth/server';
import { type DateRange } from '@/lib/types';
import { and, eq, inArray } from 'drizzle-orm';

export type CalendarDTO = {
    id: string;
    name: string;
    slug: string;
    userId: string;
    user: {
        name: string;
        email: string;
        image?: string | null;
    } | null;
    events: Omit<Event, 'createdAt' | 'updatedAt'>[];
} | undefined;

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
    cacheTag(`calendar:${userId}`);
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
        return result;
        
    } catch (err) {
        console.error('Error finding calendar', err);
        throw new Error('Failed to fetch calendar');
    }
}

export async function deleteOneEvent(eventId: string, userId: string) {
    try {
        const userCalendars = db
            .select({ id: calendars.id })
            .from(calendars)
            .where(eq(calendars.userId, userId));

        const deleted = await db
            .delete(events)
            .where(and(eq(events.id, eventId), inArray(events.calendarId, userCalendars)))
            .returning({ id: events.id });

        if (deleted.length === 0) {
            throw new Error('Event not found or access denied');
        }
    } catch (err) {
        console.error('Error deleting event', err);
        throw new Error('Failed to delete event');
    }
}

type UpdatableEventFields = Partial<
    Pick<Event, 'title' | 'date' | 'priority' | 'description' | 'completed'>
>;

export async function updateOneEvent(
    eventId: string,
    userId: string,
    data: UpdatableEventFields
) {
    try {
        const userCalendars = db
            .select({ id: calendars.id })
            .from(calendars)
            .where(eq(calendars.userId, userId));

        const updated = await db
            .update(events)
            .set({ ...data, updatedAt: new Date() })
            .where(and(eq(events.id, eventId), inArray(events.calendarId, userCalendars)))
            .returning({ id: events.id });

        if (updated.length === 0) {
            throw new Error('Event not found or access denied');
        }
    } catch (err) {
        console.error('Error updating event', err);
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