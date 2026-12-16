'use server'

import { db } from '@/db/drizzle';
import { calendars, type Calendar } from '@/db/schema';
import { auth } from '@/lib/auth/server';
import { deleteOneCalendar } from '@/lib/dal';
import { revalidatePath } from 'next/cache';

export type ActionResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  error?: string;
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

        const trimmedName = calendar.name.trim();
        const slug = trimmedName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

        if (!trimmedName || !slug) {
            return {
                success: false,
                message: 'Invalid calendar name',
                error: 'Calendar name must contain letters or digits'
            }
        }

        const newCalendar = await db.insert(calendars).values({
            name: trimmedName,
            slug,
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

export async function deleteCalendar(calendarId: string): Promise<ActionResponse> {
    try {
        const { data: session } = await auth.getSession();

        if (!session?.user) {
            return {
                success: false,
                message: 'Unauthorized access',
                error: 'Unauthorized'
            }
        }

        await deleteOneCalendar(calendarId, session.user.id);
        
        revalidatePath('/app');
        return {
            success: true,
            message: 'Succesfully removed calendar'
        }
        
    } catch (err) {
        console.error(err)

        return {
            success: false,
            message: 'An error occured while deleting the calendar',
            error: 'Failed to delete calendar'
        }
    }
}