import Link from 'next/link';
import Icon, { Icons } from '@/app/components/ui/Icon';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';
import { displayedMonth } from '@/lib/helpers';

export default function MonthSwitcher () {
    const { calendar, year, month } = useCalendarContext();
    // Need 1-based month here for displayed date, but have been receiving 0-based
    const currentMonthDisplay = displayedMonth(month);

    const prev = currentMonthDisplay === 1 ? { y: year - 1, m: 12 } : { y: year, m: currentMonthDisplay - 1 };
    const next = currentMonthDisplay === 12 ? { y: year + 1, m: 1 } : { y: year, m: currentMonthDisplay + 1 };
    return (
        <div className='flex justify-between'>
            <Link
                className='flex items-center justify-center text-white bg-(--accent) rounded-full cursor-pointer w-12 h-12'
                href={`/app/${calendar?.slug}/${prev.y}-${prev.m}`}
            >
                <Icon id={Icons.DOUBLE_ANGLE_LEFT}/>
            </Link>
            <Link
                className='flex items-center justify-center text-white bg-(--accent) rounded-full cursor-pointer w-12 h-12' 
                href={`/app/${calendar?.slug}/${next.y}-${next.m}`}
            >
                <Icon id={Icons.DOUBLE_ANGLE_RIGHT}/>
            </Link>
        </div>
    );
}