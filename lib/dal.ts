import { cache } from 'react';
import { redirect } from 'next/navigation';
import { db } from '@/db/drizzle';
import { auth } from '@/lib/auth/server';
import { type DateRange } from '@/lib/types';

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
    events: {
        id: string;
        date: string;
        // createdAt: Date;
        // updatedAt: Date;
        title: string;
        completed: boolean;
        description: string | null;
        priority: "low" | "medium" | "high";
        calendarId: string;
    }[];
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
    //   'use cache'
    //   cacheTag('issues')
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

export async function getOneCalendar(slug: string, range: DateRange) {
    const session = await requireSession();
console.log(range)
    try {
        const result: CalendarDTO = await db.query.calendars.findFirst({
            where: {
                userId: session.user.id,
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