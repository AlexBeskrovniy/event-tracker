import { notFound } from 'next/navigation';
import Day from '@/app/components/Day';

type DayParamsLoaderProps = {
    params: Promise<{
        calendar: string;
        month: string;
        day: string;
    }>
}

export default async function DayParamsLoader({ params }: DayParamsLoaderProps) {
    const { month, day } = await params;

    if (!/^(0[1-9]|[12]\d|3[01])$/.test(day)) {
        notFound();
    }

    return (<Day monthParam={month} dayParam={day} />);
}
