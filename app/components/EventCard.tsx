'use client';

import { useState, useTransition } from 'react';
import { type Event } from '@/db/schema';
import { deleteEvent, completeEvent } from '@/app/actions/events';
import { iconsStrokeWidth } from '@/lib/constants';
import { type EventFormModalState } from '@/app/components/EventFormModal';
import PriorityBadge from '@/app/components/PriorityBadge';
import { Check, PencilLine, Trash2 } from 'lucide-react';

type EventCardProps = {
    event: Omit<Event, 'createdAt' | 'updatedAt'>;
    setModalState: React.Dispatch<React.SetStateAction<EventFormModalState>>;
}

export default function EventCard({ event, setModalState }: EventCardProps) {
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
                setIsRemoving(false);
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
        setModalState({
            isOpen: true,
            defaultData: {
                date: event.date,
                title: event.title,
                priority: event.priority,
                description: event.description,
                id: event.id
            },
            mode: 'edit'
        })
    }

    return (
        <div
            onClick={toggleComplete}
            className={['group flex select-none items-start gap-3 border py-3.5 pl-3.5 pr-2.5 cursor-pointer transition-all duration-200',
                event.completed
  			        ? 'border-border bg-card-done shadow-none hover:border-border-hover'
                    : 'border-border bg-card shadow-card hover:border-border-hover hover:shadow-card-hover',
  			    isRemoving && 'pointer-events-none translate-x-3.5 scale-[0.98] opacity-0',
  			    isPending && 'pointer-events-none opacity-60',
            ].filter(Boolean).join(' ')}
        >
                {/* Checkbox */}
                <button
                    type="button"
                    role="checkbox"
                    aria-checked={event.completed}
                    aria-label={event.completed ? 'Mark as active' : 'Mark as completed'}
                    disabled={isPending}
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleComplete();
                    }}
                    className={[
                        'flex-center size-6 shrink-0 rounded-full border-[1.75px] text-white transition-all duration-150 active:scale-[0.84] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60',
                        event.completed
                            ? 'animate-check-pop border-success bg-success'
                            : 'border-checkbox-border bg-transparent group-hover:border-success group-hover:bg-success-soft',
                    ].join(' ')}
                >
                    <span className={['transition-all duration-150',
                            event.completed ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                        ].join(' ')}
                    >
                        <Check className='size-4' strokeWidth={iconsStrokeWidth} />
                    </span>
                </button>

                {/* Title, priority, description */}
                <div className={['flex min-w-0 flex-1 flex-col gap-1 transition-opacity duration-200',
                    event.completed ? 'opacity-50' : 'opacity-100',
                    ].join(' ')}
                >
                    <div className="flex-center flex-wrap gap-2">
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
                        onClick={(e) => {
                            e.stopPropagation();
                            handleEdit();
                        }}
                        className={[
                            'inline-flex size-8 items-center justify-center rounded-lg',
                            'bg-transparent text-muted opacity-35 transition-all duration-150',
                            'group-hover:opacity-80 hover:opacity-100! hover:bg-hover hover:text-foreground',
                            'active:scale-90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50',
                        ].join(' ')}
                    >
                        <PencilLine className='size-4' strokeWidth={iconsStrokeWidth} />
                    </button>

                    <button
                        type="button"
                        aria-label="Delete event"
                        title="Delete"
                        disabled={isPending}
                        onClick={(e) => {
                            e.stopPropagation();
                            handleDelete();
                        }}
                        className={[
                            'inline-flex size-8 items-center justify-center rounded-lg',
                            'bg-transparent text-muted opacity-35 transition-all duration-150',
                            'group-hover:opacity-80 hover:opacity-100! hover:bg-danger-soft hover:text-danger',
                            'active:scale-90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/50',
    			        ].join(' ')}
                    >
                        <Trash2 className='size-4' strokeWidth={iconsStrokeWidth} />
                    </button>
                </div>
            </div>

    );
}

