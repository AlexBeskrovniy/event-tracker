export function HeaderSkeleton() {
    return (
        <div
            aria-hidden="true"
            className="flex-between py-4"
        >
            <div className="h-8 w-16 animate-pulse rounded-md bg-card" />
            <div className="h-8 w-8 animate-pulse rounded-full bg-card" />
        </div>

    );
}
