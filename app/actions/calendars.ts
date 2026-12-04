'use server'

import { updateTag } from 'next/cache';
import { db } from '@/db/drizzle';
import { calendars, type Calendar } from '@/db/schema';
import { auth } from '@/lib/auth/server';
import { requireSession, getOneCalendar, type CalendarDTO } from '@/lib/dal';
import { getMonthRange } from '@/lib/helpers';

export type ActionResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  error?: string;
}

export async function getCurrentMonthData(slug: string, year: number, month: number): Promise<ActionResponse & { calendar?: CalendarDTO }> {
    const session = await requireSession();
    const range = getMonthRange(year, month);
    const data = await getOneCalendar(session.user.id, slug, range);

    if (!data) {
        return {
            success: false,
            message: 'Faided to fetch data',
            error: 'An error occured during fetching data'
        }
    }

    updateTag('calendar');

    return {
        success: true,
        message: 'Succesfully fetch calendar data for current month',
        calendar: data
    }
}

export async function createCalendar(calendar: {name: string}): Promise<ActionResponse & { calendar?: Calendar }> {
    try {
        const { data: session } = await auth.getSession();
        
        if (!session?.user) {
            return {
                success: false,
                message: 'Unauthorized access',
                error: 'Unauthorized'
            }
        }

        // Validate calendar data here before insertion

        const newCalendar = await db.insert(calendars).values({
            name: calendar.name,
            slug: calendar.name.toLowerCase(),
            userId: session.user.id
        }).returning();

        return {
            success: true,
            message: 'Succesfully created your personal calendar',
            calendar: newCalendar[0]
        }

    } catch(err) {
        console.error(err);

        return {
            success: false,
            message: 'An error occured while creating the calendar',
            error: 'Failed to create calendar'
        }
    }
}