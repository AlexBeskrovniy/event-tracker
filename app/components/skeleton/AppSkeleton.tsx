'use client';

import { useSelectedLayoutSegments } from 'next/navigation';
import { HeaderSkeleton } from '@/app/components/skeleton/HeaderSkeleton';
import { MonthSkeleton } from '@/app/components/skeleton/MonthSkeleton';
import { DaySkeleton } from '@/app/components/skeleton/DaySkeleton';

export function AppSkeleton() {
    const segments = useSelectedLayoutSegments();

    const renderPageSkeleton = () => {
        if (segments.length === 0) {
            return <MonthSkeleton />;
        }

        return <DaySkeleton count={3} />;
    };

    return (
        <>
            <HeaderSkeleton />
            {renderPageSkeleton()}
        </>
    );
}
