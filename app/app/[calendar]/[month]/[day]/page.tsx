import { Suspense } from 'react';
import DayParamsLoader from '@/app/components/DayParamsLoader';
import { DaySkeleton } from '@/app/components/skeleton/DaySkeleton';

export default function DayPage({ params }: { params: Promise<{ calendar: string, month: string, day: string }>}) {

    return (
        <Suspense fallback={<DaySkeleton count={3} />}>
            <DayParamsLoader params={params} />
        </Suspense>
    );
}

