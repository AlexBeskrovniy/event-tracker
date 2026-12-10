import { useActionState } from 'react';
import { type ActionResponse } from '@/lib/types';
import { createEvent, updateEvent } from '@/app/actions/events';
import { type Event } from '@/db/schema';
import { type EventFormModalState } from '@/app/components/EventFormModal';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';
import FormButton from '@/app/components/ui/FormButton';

type EventFormProps = {
    eventData: Partial<Event>;
    setModalState: React.Dispatch<React.SetStateAction<EventFormModalState>>;
    mode?: 'create' | 'edit';
}

const initialState: ActionResponse = {
  success: false,
  message: '',
  errors: undefined,
}

export default function EventForm({ eventData, setModalState, mode = 'create' }: EventFormProps) {
    const [state, formAction, isPending] = useActionState<ActionResponse, FormData>(async (_prevState: ActionResponse, formData: FormData) => {
        try {
            const action = mode === 'edit'
                ? updateEvent
                : createEvent

            const res = await action(formData);
            if (res.success) {
                setModalState({
                    isOpen: false,
                    mode: 'create',
                    defaultData: {
                        date: eventData.date,
                        title: '',
                        priority: 'medium',
                        description: ''
                    }
                });
            }
            return res;
        } catch (err) {
            console.error(err);
            return {
                success: false,
                message: 'An error occured'
            }
        }
    }, initialState);
    const { calendar } = useCalendarContext();

    return (
        <div className='bg-surface px-4 py-6 my-auto w-[min(400px,90vw)] flex flex-col border border-border rounded-lg'>
        <h1 className='text-2xl font-bold'>{mode === 'create' ? 'Add new event' : 'Edit event'}</h1>
            <form
                action={formAction}
                className='flex flex-col gap-10 my-8'
            >
                {state.message && !state.success && (
                    <div className="rounded-md px-3 py-2 text-sm text-danger">
                        {state.message}
                    </div>
                )}
                
                <fieldset
                    className='flex flex-col gap-4 text-start'
                    disabled={isPending}
                >
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='event-date'>Date</label>
                        <div className=''>
                        {/*<span className="form-date-input-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                            </span>*/}
                            <input
                                className='w-full'
                                type="date"
                                name="date"
                                id="event-date"
                                aria-describedby='date-error'
                                defaultValue={eventData?.date ?? ''}
                                required
                            />
                            {state?.errors?.properties?.date && (
                                state.errors?.properties?.date.errors?.map(error => (
                                    <p key={'date-error'} id="date-error" className="text-sm text-danger">
                                        {error}
                                    </p>
                                ))
                            )}
                        </div>
                    </div>
                    
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='event-title'>Title</label>
                        <input
                            type="text"
                            name="title"
                            id="event-title"
                            aria-describedby='title-error'
                            defaultValue={eventData?.title ?? ''}
                            required
                        />
                        {state?.errors?.properties?.title && (
                            state.errors?.properties?.title.errors?.map(error => (
                                <p key={'title-error'} id="title-error" className="text-sm text-danger">
                                    {error}
                                </p>
                            ))
                        )}
                    </div>
                    <div className='flex flex-col gap-2'>
                        <p className='text-sm opacity-80'>Priority</p>
                        <div className='flex items-center gap-10'>
                            <div className='flex items-center gap-4'>
                                <label htmlFor="priority-radio-1">Low</label>
                                <input
                                    type="radio"
                                    name="priority"
                                    value="low"
                                    id="priority-radio-1"
                                    aria-describedby='priority-error'
                                    defaultChecked={eventData?.priority === 'low'}
                                />
                            </div>

                            <div className='flex items-center gap-4'>
                                <label htmlFor="priority-radio-2">Medium</label>
                                <input
                                    type="radio"
                                    name="priority"
                                    value="medium"
                                    id="priority-radio-2"
                                    aria-describedby='priority-error'
                                    defaultChecked={mode === 'create' || eventData?.priority === 'medium'}
                                />
                            </div>

                            <div className='flex items-center gap-4'>
                                <label htmlFor="priority-radio-3">High</label>
                                <input
                                    type="radio"
                                    name="priority"
                                    value="high"
                                    id="priority-radio-3"
                                    aria-describedby='priority-error'
                                    defaultChecked={eventData?.priority === 'high'}
                                />
                            </div>
                            {state?.errors?.properties?.priority && (
                                state.errors?.properties?.priority.errors?.map((error, idx) => (
                                    <p key={`priority-error-${idx}`} id="priority-error" className="text-sm text-danger">
                                        {error}
                                    </p>
                                ))
                            )}
                        </div>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='event-description'>Notes</label>
                        <textarea
                            name="description" 
                            id="event-description"
                            aria-describedby='description-error'
                            defaultValue={eventData?.description ?? ''}
                            rows={5}
                        >
                        </textarea>
                        {state?.errors?.properties?.description && (
                            state.errors?.properties?.description.errors?.map((error, idx) => (
                                <p key={`description-error-${idx}`} id="description-error" className="text-sm text-danger">
                                    {error}
                                </p>
                            ))
                        )}
                    </div>

                    <input type="hidden" name="calendar_id" value={calendar?.id ?? ''} />
                    {mode === 'edit' && <input type="hidden" name="event_id" value={eventData.id ?? ''} />}
                </fieldset>

                <FormButton loading={isPending} text={'Submit'} />
            </form>
        </div>
    );
}
