import Icon, { Icons } from '@/app/components/ui/Icon';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';

export default function MonthSwitcher () {
    const { changeMonth, isPending } = useCalendarContext();

    return (
        <div className='flex justify-between'>
            <button
                className='flex items-center justify-center text-white bg-(--accent) rounded-full cursor-pointer w-12 h-12'
                onClick={() => changeMonth(-1)}
                disabled={isPending}
            >
                <Icon id={Icons.DOUBLE_ANGLE_LEFT}/>
            </button>
            <button
                className='flex items-center justify-center text-white bg-(--accent) rounded-full cursor-pointer w-12 h-12' 
                onClick={() => changeMonth(1)}
                disabled={isPending}
            >
                <Icon id={Icons.DOUBLE_ANGLE_RIGHT}/>
            </button>
        </div>
    );
}