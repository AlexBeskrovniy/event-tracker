'use server'

import { updateTag } from 'next/cache';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '@/db/drizzle';
import { calendars, events } from '@/db/schema';
import { auth } from '@/lib/auth/server';
import { type ActionResponse } from '@/lib/types';
import { deleteOneEvent, updateOneEvent } from '@/lib/dal';

const EventInputSchema = z
    .object({
        date: z.iso.date('Invalid date'),
        title: z.string().min(1, 'Title must contain at least one character'),
        priority: z.enum(['low', 'medium', 'high'], 'Invalid "priority" value'),
        description: z.string().max(255, 'Too long notes').optional().nullable(),
        calendarId: z.string('Calendar ID is required')

    })

export type EventInputData = z.infer<typeof EventInputSchema>;

export async function createEvent(formData: FormData): Promise<ActionResponse> {
    try {
        const { data: session } = await auth.getSession();
        
        if (!session?.user) {
            return {
                success: false,
                message: 'Unauthorized access',
                error: 'Unauthorized'
            }
        }

        const data = {
            date: formData.get('date') as string,
            title: formData.get('title') as string,
            priority: formData.get('priority') as string,
            description: formData.get('description') as string,
            calendarId: formData.get('calendar_id') as string
        }

        const validationResult = EventInputSchema.safeParse(data);
        if (!validationResult.success) {
            return {
                success: false,
                message: 'Validation failed',
                errors: z.treeifyError(validationResult.error),
            }
        }
        
        const validatedData = validationResult.data;
        const ownedCalendar = await db
            .select({ id: calendars.id })
            .from(calendars)
            .where(
                and(
                    eq(calendars.id, validatedData.calendarId),
                    eq(calendars.userId, session.user.id)
                )
            );

        if (ownedCalendar.length === 0) {
            return {
                success: false,
                message: 'Calendar not found',
                error: 'Forbidden'
            }
        }

        await db.insert(events).values({
            date: validatedData.date,
            title: validatedData.title,
            priority: validatedData.priority,
            description: validatedData.description || null,
            calendarId: validatedData.calendarId
        })

        updateTag(`calendar:${session.user.id}`);

        return {
            success: true,
            message: 'Succesfully created event'
        }
    } catch (err) {
        console.error(err)

        return {
            success: false,
            message: 'An error occured while creating the event',
            error: 'Failed to create event'
        }
    }
}

export async function deleteEvent(eventId: string): Promise<ActionResponse> {
    try {
        const { data: session } = await auth.getSession();

        if (!session?.user) {
            return {
                success: false,
                message: 'Unauthorized access',
                error: 'Unauthorized'
            }
        }

        await deleteOneEvent(eventId, session.user.id);
        updateTag(`calendar:${session.user.id}`);

        return {
            success: true,
            message: 'Succesfully removed event'
        }
        
    } catch (err) {
        console.error(err)

        return {
            success: false,
            message: 'An error occured while deleting the event',
            error: 'Failed to delete event'
        }
    }

}

export async function updateEvent(formData: FormData): Promise<ActionResponse> {
    try {
        const { data: session } = await auth.getSession();
        
        if (!session?.user) {
            return {
                success: false,
                message: 'Unauthorized access',
                error: 'Unauthorized'
            }
        }

        const eventId = formData.get('event_id') as string;

        if (!eventId) {
            return {
                success: false,
                message: 'Invalid event data',
                error: 'Failed updating event'
            }
        }

        const data = {
            date: formData.get('date') as string,
            title: formData.get('title') as string,
            priority: formData.get('priority') as string,
            description: formData.get('description') as string,
            calendarId: formData.get('calendar_id') as string
        }
        const validationResult = EventInputSchema.safeParse(data);
        if (!validationResult.success) {
            return {
                success: false,
                message: 'Validation failed',
                errors: z.treeifyError(validationResult.error),
            }
        }
        
        const validatedData = validationResult.data;

        await updateOneEvent(eventId, session.user.id, {
            date: validatedData.date,
            title: validatedData.title,
            priority: validatedData.priority,
            description: validatedData.description || null
        });
        updateTag(`calendar:${session.user.id}`);

        return {
            success: true,
            message: 'Succesfully updated event'
        }
    } catch (err) {
        console.error(err)

        return {
            success: false,
            message: 'An error occured while updating the event',
            error: 'Failed to update event'
        }
    }

}

export async function completeEvent(eventId: string, status: boolean): Promise<ActionResponse> {
    try {
        const { data: session } = await auth.getSession();

        if (!session?.user) {
            return {
                success: false,
                message: 'Unauthorized access',
                error: 'Unauthorized'
            }
        }

        await updateOneEvent(eventId, session.user.id, { completed: status });
        updateTag(`calendar:${session.user.id}`);

        return {
            success: true,
            message: 'Succesfully updated event'
        }
        
    } catch (err) {
        console.error(err)

        return {
            success: false,
            message: 'An error occured while updating the event',
            error: 'Failed to update event'
        }
    }

}
