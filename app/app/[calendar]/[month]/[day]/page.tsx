import Day from '@/app/components/Day';

export default async function DayPage({ params }: { params: Promise<{ calendar: string, month: string, day: string }>}) {
    const { month, day } = await params;

    return (
        <Day monthParam={month} dayParam={day} />
    )
}
