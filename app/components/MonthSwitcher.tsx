import Link from 'next/link';
import { useCalendarContext } from '@/app/components/providers/CalendarProvider';
import { displayedMonth } from '@/lib/helpers';
import { iconsStrokeWidth } from '@/lib/constants';
import { ChevronsLeft, ChevronsRight } from 'lucide-react';

export default function MonthSwitcher () {
    const { calendar, year, month } = useCalendarContext();
    // Need 1-based month here for displayed date, but have been receiving 0-based
    const currentMonthDisplay = displayedMonth(month);

    const prev = currentMonthDisplay === 1 ? { y: year - 1, m: 12 } : { y: year, m: currentMonthDisplay - 1 };
    const next = currentMonthDisplay === 12 ? { y: year + 1, m: 1 } : { y: year, m: currentMonthDisplay + 1 };
    const prevMonthStr = String(prev.m).padStart(2, '0');
    const nextMonthStr = String(next.m).padStart(2, '0');
    return (
        <div className='flex-between'>
            <Link
                className='flex-center bg-accent text-foreground cursor-pointer size-12'
                href={`/app/c/${calendar?.slug}/${prev.y}-${prevMonthStr}`}
            >
                <ChevronsLeft strokeWidth={iconsStrokeWidth} />
            </Link>
            <Link
                className='flex-center bg-accent text-foreground cursor-pointer size-12' 
                href={`/app/c/${calendar?.slug}/${next.y}-${nextMonthStr}`}
            >
                <ChevronsRight strokeWidth={iconsStrokeWidth} />
            </Link>
        </div>
    );
}