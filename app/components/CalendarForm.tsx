'use client';

import { useActionState } from 'react';
import { useRouter } from 'next/navigation';
import { createCalendar, type ActionResponse } from '@/app/actions/calendars';
import FormButton from '@/app/components/ui/FormButton';

const initialState: ActionResponse = {
    success: false,
    message: '',
};

export default function CalendarForm() {
    const router = useRouter();
    const [state, formAction, isPending] = useActionState<ActionResponse, FormData>(async (_prevState: ActionResponse, formData: FormData) => {
        try {
            const calendarName = formData.get('title') as string;

            const result = await createCalendar({name: calendarName});

            if (result.success) {
                if (result.calendar) {
                    router.push(`/app/c/${result.calendar.slug}`);
                } else {
                    router.refresh();
                }
            }

            return result;
        } catch (err) {
            console.error(err);
            return {
                success: false,
                message: 'Failed to create new calendar',
            };
        }
    }, initialState);

    return (
        <div className='bg-surface px-4 py-6 my-auto flex flex-col w-full border rounded-lg'>
            <h1 className='text-2xl font-bold'>Add Calendar</h1>
            <form
                action={formAction}
                className='flex flex-col gap-10 my-8'
            >
                {state.message && !state.success && (
                    <div className="rounded-md px-3 py-2 text-sm text-danger">
                        {state.message}
                    </div>
                )}
                <div className='flex flex-col gap-2'>
                    <label htmlFor='calendar-name'>Name</label>
                    <input
                        type="text"
                        name="title"
                        id="calendar-name"
                        aria-describedby='name-error'
                        required
                    />
                </div>
                <FormButton loading={isPending} text={'Submit'} />
            </form>
        </div>
    );
}
