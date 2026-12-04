import { type Event } from '@/db/schema';
import Icon, { Icons } from '@/app/components/ui/Icon';
import Badge from './PriorityBadge';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';

type EventCardProps = {
    event: Omit<Event, 'createdAt' | 'updatedAt'>
}


export default function EventCard({ event }: EventCardProps) {
    const { deleteEventHandler, isPending } = useCalendarContext();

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
                <div className='flex-center size-8 bg-(--background-highlight) rounded-full cursor-pointer'>
                    <input type="checkbox" defaultChecked={event.completed} hidden />
                    {event.completed && <Icon id={Icons.CHECK} />}
                </div>
                <button
                    className='flex-center size-8 bg-(--background-highlight) rounded-full cursor-pointer'
                    onClick={() => deleteEventHandler(event.id)}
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

