import { useTransition } from 'react';
import { type Event } from '@/db/schema';
import { deleteEvent, completeEvent } from '@/app/actions/events';
import Icon, { Icons } from '@/app/components/ui/Icon';
import Badge from '@/app/components/PriorityBadge';

type EventCardProps = {
    event: Omit<Event, 'createdAt' | 'updatedAt'>
}


export default function EventCard({ event }: EventCardProps) {
    const [isPending, startTransition] = useTransition();

    async function handleDelete(id: string) {
        startTransition(async () => {
            try {
                const result = await deleteEvent(id)

                if (!result.success) {
                    throw new Error(result.error || 'Failed to delete event')
                }
            } catch (err) {
                console.error(err);
            }
        })
    }

    async function handleComplete(id: string, status: boolean) {
        startTransition(async () => {
            try {
                const result = await completeEvent(id, status);
                
                if (!result.success) {
                    throw new Error(result.error || 'Failed to complete event')
                }
            } catch (err) {
                console.error(err);
            }
        })
    }

    return (
        <div className='relative bg-(--background-contrast) text-(--text-color) border border-white p-4'>
            <div className='flex-center'>
                <div className='font-bold'>
                    {event.title}
                </div>
                <Badge priority={event.priority} />
            </div>
            <div className='text-sm opacity-35'>
                {event.description || 'No notes'}
            </div>
            <div className='flex-between mt-2'>
                <label className='flex-center size-8 bg-(--background-highlight) rounded-full cursor-pointer'>
                    <input
                        type="checkbox"
                        defaultChecked={event.completed}
                        onChange={() => handleComplete(event.id, !event.completed)}
                        hidden
                    />
                    {event.completed && <Icon id={Icons.CHECK} />}
                </label>
                <button
                    className='flex-center size-8 bg-(--background-highlight) rounded-full cursor-pointer'
                    onClick={() => handleDelete(event.id)}
                    disabled={isPending}
                >
                    <Icon id={Icons.BIN} />
                </button>
            </div>
            <div className='text-3xl text-[#007C00] p-1 absolute top-[50%] left-[70%] translate-y-[-50%] -rotate-45 border border-[#007C00] rounded-[10px]' hidden={!event.completed}>
                Done
            </div>
        </div>
    );
}

