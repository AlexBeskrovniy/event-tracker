import { HeaderSkeleton } from '@/app/components/skeleton/HeaderSkeleton';
import { DaySkeleton } from '@/app/components/skeleton/DaySkeleton';

export default function AppLoading() {
    return (
        <>
            <HeaderSkeleton />
            <DaySkeleton count={3} />
        </>
    );
}