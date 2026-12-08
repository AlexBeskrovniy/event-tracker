'use client';

import { useState, useTransition } from 'react';
import { type Event } from '@/db/schema';
import { deleteEvent, completeEvent } from '@/app/actions/events';
import Icon, { Icons } from '@/app/components/ui/Icon';
import PriorityBadge from '@/app/components/PriorityBadge';

type EventCardProps = {
    event: Omit<Event, 'createdAt' | 'updatedAt'>
}

export default function EventCard({ event }: EventCardProps) {
    const [isRemoving, setIsRemoving] = useState(false);
    const [isPending, startTransition] = useTransition();

    async function handleDelete() {
        if (isRemoving || isPending) return;
        setIsRemoving(true);

        startTransition(async () => {
            try {
                // Animation delay
                await new Promise(res => setTimeout(res, 180))
                const result = await deleteEvent(event.id)

                if (!result.success) {
                    throw new Error(result.error || 'Failed to delete event')
                }
            } catch (err) {
                console.error(err);
            }
        })
    }

    async function toggleComplete() {
        startTransition(async () => {
            try {
                const result = await completeEvent(event.id, !event.completed);
                
                if (!result.success) {
                    throw new Error(result.error || 'Failed to complete event')
                }
            } catch (err) {
                console.error(err);
            }
        })
    }

    async function handleEdit() {

    }

    return (
        <div
            onClick={toggleComplete}
            className={['group flex select-none items-start gap-3 rounded-[14px] border py-3.5 pl-3.5 pr-2.5 cursor-pointer transition-all duration-200',
                event.completed
  			        ? 'border-border bg-card-done shadow-none hover:border-border-hover'
                    : 'border-border bg-card shadow-card hover:border-border-hover hover:shadow-card-hover',
  			    isRemoving && 'pointer-events-none translate-x-3.5 scale-[0.98] opacity-0',
  			    isPending && 'pointer-events-none opacity-60',
            ].filter(Boolean).join(' ')}
        >
                {/* Checkbox */}
                <label className={['mt-[1px] inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-[1.75px] text-white transition-all duration-150 active:scale-[0.84] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60',
    			event.completed
                    ? 'animate-check-pop border-success bg-success'
                    : 'border-checkbox-border bg-transparent group-hover:border-success group-hover:bg-success-soft',
                ].join(' ')}
                >
                    <input
                        aria-checked={event.completed}
                        aria-label={event.completed ? 'Mark as competed' : 'Mark as active'}
                        disabled={isPending}
                        onChange={(e) => {
                            e.stopPropagation()
                            toggleComplete()
                        }}
                        hidden
                    />
                    <span className={['transition-all duration-150',
                            event.completed ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                        ].join(' ')}
                    >
                        <Icon id={Icons.CHECK} />
                    </span>
                </label>

                {/* Title, priority, description */}
    		<div className={['flex min-w-0 flex-1 flex-col gap-1 transition-opacity duration-200',
    			event.completed ? 'opacity-50' : 'opacity-100',
            ].join(' ')}
    		>
                    <div className="flex flex-wrap items-center gap-2">
    			<span
                            className={[
                                'wrap-break-word text-[14.5px] font-medium leading-[1.35] text-foreground',
                                event.completed && 'line-through',
                            ]
                                .filter(Boolean)
                                .join(' ')}
                        >
                            {event.title}
                        </span>

                        <PriorityBadge priority={event.priority} />
                    </div>

                    {event.description && (
                        <p className="line-clamp-2 text-[13px] leading-[1.45] text-muted">
                            {event.description}
                        </p>
                    )}
                </div>

                {/* Action buttons */}
                <div className="-mt-1 flex shrink-0 items-center gap-0.5">
                    <button
                        type="button"
                        aria-label="Edit event"
                        title="Edit"
                        disabled={isPending}
                        onClick={handleEdit}
                        className={[
                            'inline-flex h-8 w-8 items-center justify-center rounded-lg',
                            'bg-transparent text-muted opacity-35 transition-all duration-150',
                            'group-hover:opacity-80 hover:!opacity-100 hover:bg-hover hover:text-foreground',
                            'active:scale-90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50',
                        ].join(' ')}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-[15px] w-[15px]"
    			>
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
    			</svg>
                    </button>

                    <button
                        type="button"
                        aria-label="Delete event"
                        title="Delete"
                        disabled={isPending}
                        onClick={handleDelete}
                        className={[
                            'inline-flex h-8 w-8 items-center justify-center rounded-lg',
                            'bg-transparent text-muted opacity-35 transition-all duration-150',
                            'group-hover:opacity-80 hover:!opacity-100 hover:bg-danger-soft hover:text-danger',
                            'active:scale-90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/50',
    			].join(' ')}
                    >
    			<svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-[15px] w-[15px]"
    			>
                            <path d="M3 6h18" />
                            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
    			</svg>
                    </button>
                </div>
            </div>
        



    );
}


        // <div className='relative bg-(--background-contrast) text-(--text-color) border border-white p-4'>
        //     <div className='flex-center'>
        //         <div className='font-bold'>
        //             {event.title}
        //         </div>
        //         <Badge priority={event.priority} />
        //     </div>
        //     <div className='text-sm opacity-35'>
        //         {event.description || 'No notes'}
        //     </div>
        //     <div className='flex-between mt-2'>
        //         <label className='flex-center size-8 bg-(--background-highlight) rounded-full cursor-pointer'>
        //             <input
        //                 type="checkbox"
        //                 defaultChecked={event.completed}
        //                 onChange={() => handleComplete(event.id, !event.completed)}
        //                 hidden
        //             />
        //             {event.completed && <Icon id={Icons.CHECK} />}
        //         </label>
        //         <button
        //             className='flex-center size-8 bg-(--background-highlight) rounded-full cursor-pointer'
        //             onClick={() => handleDelete(event.id)}
        //             disabled={isPending}
        //         >
        //             <Icon id={Icons.BIN} />
        //         </button>
        //     </div>
        //     <div className='text-3xl text-[#007C00] p-1 absolute top-[50%] left-[70%] translate-y-[-50%] -rotate-45 border border-[#007C00] rounded-[10px]' hidden={!event.completed}>
        //         Done
        //     </div>
        // </div>
