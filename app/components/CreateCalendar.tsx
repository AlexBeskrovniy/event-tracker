'use client';

import { useRouter } from 'next/navigation';
import { useActionState, startTransition } from 'react';
import { CalendarPlus, Plus } from 'lucide-react';
import { createCalendar, type ActionResponse } from '@/app/actions/calendars';
import { iconsStrokeWidth } from '@/lib/constants';
import Spinner from '@/app/components/ui/Spinner';

const initialActionState: ActionResponse = {
    success: false,
    message: '',
};

export default function CreateCalendar() {
    const router = useRouter();

    const [state, dispatchAction, isPending] = useActionState<ActionResponse>(
        async () => {
            const data = { name: 'Personal' };

            try {
                const result = await createCalendar(data);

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
        },
        initialActionState
    );

    function handleCreateCalendar() {
        startTransition(() => {
            dispatchAction();
        });
    }

    return (
        <section className='flex w-full max-w-md flex-col items-center gap-5 rounded-2xl border border-border bg-surface px-6 py-10 text-center shadow-card sm:px-8'>
            <div className='flex-center size-12 rounded-xl border border-border bg-card text-success'>
                <CalendarPlus className='size-6' strokeWidth={iconsStrokeWidth} />
            </div>

            <div className='flex flex-col gap-2'>
                <h1 className='text-xl font-semibold text-foreground'>
                    No calendars yet
                </h1>
                <p className='text-sm leading-relaxed text-muted'>
                    Create your personal calendar to start tracking daily events and priorities.
                </p>
            </div>

            {state.message && !state.success && (
                <p className='w-full rounded-lg bg-danger-soft px-3 py-2 text-xs text-danger'>
                    {state.error || state.message}
                </p>
            )}

            <button
                type="button"
                onClick={handleCreateCalendar}
                disabled={isPending}
                className='flex-center gap-2 button'
            >
                {isPending ? (
                    <>
                        <Spinner />
                        <span>Creating...</span>
                    </>
                ) : (
                    <>
                        <Plus className='size-4' strokeWidth={2.2} />
                        <span>Create Personal Calendar</span>
                    </>
                )}
            </button>
        </section>
    );
}















// 'use client'
//
// import { useRouter } from 'next/navigation';
// import { useActionState, startTransition } from 'react';
// import { createCalendar, type ActionResponse } from '@/app/actions/calendars';
//
// type CreateCalendarProps = {
//     def?: boolean;
// }
//
// const initialActionState: ActionResponse = {
//     success: false,
//     message: '',
// }
//
// export default function CreateCalendar({ def }: CreateCalendarProps) {
//     const router = useRouter();
//     const [state, dispatchAction, isPending] = useActionState<ActionResponse>(async (prevState: ActionResponse ) => {
//         const data = {
//             name: 'Personal'
//         }
//
//         try {
//             const result = await createCalendar(data);
//
//             if (result.success) {
//                 result.calendar ? router.push(`/app/${result.calendar.slug}`) : router.refresh();
//             }
//
//             return result;
//         } catch (err) {
//             console.error(err);
//             return {
//                 success: false,
//                 message: "Failed to create new calendar",
//             }
//         }
//     }, initialActionState)
//
//     function handleCreateCalendar() {
//         startTransition(() => {
//             dispatchAction();
//         })
//     } 
//
//     return (
//         <button
//             className='button'
//             onClick={handleCreateCalendar} 
//             disabled={isPending}
//         >
//             Create your first calendar
//         </button>
//     );
// }