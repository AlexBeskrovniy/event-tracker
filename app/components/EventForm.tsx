import { useRef } from 'react';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';
import FormButton from '@/app/components/ui/FormButton';

type EventFormProps = {
    defaultDate: string;
}

export default function EventForm({ defaultDate }: EventFormProps) {
    const formRef = useRef<HTMLFormElement | null>(null);
    const { calendar, addEventHandler, isPending } = useCalendarContext();

    async function submitHandler(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(formRef.current as HTMLFormElement)
        await addEventHandler(formData)
    }

    return (
        <div className='bg-(--background-contrast) px-4 py-6 my-auto w-[min(400px,90vw)] flex flex-col border rounded-lg'>
        <h1 className='text-2xl font-bold'>Add new event</h1>
            <form
                ref={formRef}
                onSubmit={(e) => submitHandler(e)}
                className='flex flex-col gap-10 my-8'
            >
                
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
                                defaultValue={defaultDate}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='event-title'>Title</label>
                        <input
                            type="text"
                            name="title"
                            id="event-title"
                            aria-describedby='title-error'
                            required
                        />
                    </div>
                    <div className='flex flex-col gap-2'>
                        <p className='text-sm opacity-80'>Priority</p>
                        <div className='flex items-center gap-10'>
                            <div className='flex item-center gap-4'>
                                <label htmlFor="priority-radio-1">Low</label>
                                <input
                                    type="radio"
                                    name="priority"
                                    value="low"
                                    id="priority-radio-1"
                                    aria-describedby='priority-error'
                                />
                            </div>

                            <div className='flex item-center gap-4'>
                                <label htmlFor="priority-radio-2">Medium</label>
                                <input
                                    type="radio"
                                    name="priority"
                                    value="medium"
                                    id="priority-radio-2"
                                    aria-describedby='priority-error'
                                    defaultChecked
                                />
                            </div>

                            <div className='flex item-center gap-4'>
                                <label htmlFor="priority-radio-3">High</label>
                                <input
                                    type="radio"
                                    name="priority"
                                    value="high"
                                    id="priority-radio-3"
                                    aria-describedby='priority-error'
                                />
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='event-description'>Notes</label>
                        <textarea
                            name="description" 
                            id="event-description"
                            aria-describedby='description-error'
                            rows={5}
                        >
                        </textarea>
                    </div>
                        
                    <input type="hidden" name="calendar_id" value={calendar?.id} />
                </fieldset>

                <FormButton loading={isPending} text={'Submit'} />
            </form>
        </div>
    );
}
    // {state.message && !state.success && (
    //     <div className="rounded-md px-3 py-2 text-sm text-red-500">
    //         {state.message}
    //     </div>
    // )}
                            // {state?.errors?.properties?.date && (
                            //     state.errors?.properties?.date.errors?.map(error => (
                            //         <p key={'date-error'} id="date-error" className="text-sm text-red-500">
                            //             {error}
                            //         </p>
                            //     ))
                            // )}
                        // {state?.errors?.properties?.title && (
                        //     state.errors?.properties?.title.errors?.map(error => (
                        //         <p key={'title-error'} id="title-error" className="text-sm text-red-500">
                        //             {error}
                        //         </p>
                        //     ))
                        // )}
                        // {state?.errors?.properties?.priority && (
                        //     state.errors?.properties?.priority.errors?.map(error => (
                        //         <p key={'title-error'} id="title-error" className="text-sm text-red-500">
                        //             {error}
                        //         </p>
                        //     ))
                        // )}
                        // {state?.errors?.properties?.description && (
                        //     state.errors?.properties?.description.errors?.map(error => (
                        //         <p key={'title-error'} id="title-error" className="text-sm text-red-500">
                        //             {error}
                        //         </p>
                        //     ))
                        // )}
