type CalendarSkeletonProps = {
    /** Set to true if the header (avatar + logout) is also part of the loading subtree */
    showHeader?: boolean
}

const WEEKDAYS = 7
const DAY_CELLS = 42 // 6 rows x 7 columns

export function MonthSkeleton({ showHeader = false }: CalendarSkeletonProps) {
    return (
        <div
            role="status"
            aria-label="Loading calendar"
            className="mx-auto w-full"
        >
            <span className="sr-only">Loading calendar...</span>

            {/* Optional Top Bar (avatar + logout) */}
            {showHeader && (
                <div
                    aria-hidden="true"
                    className="flex-between py-4"
                >
                    <div className="h-8 w-8 animate-pulse rounded-full bg-card" />
                    <div className="h-8 w-16 animate-pulse rounded-md bg-card" />
                </div>
            )}

            {/* Centered Title & Month */}
            <div
                aria-hidden="true"
                className="mb-8 flex flex-col items-center gap-2"
            >
                <div className="h-5 w-44 animate-pulse rounded-md bg-card" />
                <div className="h-4 w-28 animate-pulse rounded-md bg-card/80" />
            </div>

            {/* 7-Column Calendar Grid */}
            <div aria-hidden="true" className="w-full">
                {/* Weekday Header Row */}
                <div className="mb-1 grid grid-cols-7 gap-1">
                    {Array.from({ length: WEEKDAYS }).map((_, i) => (
                        <div
                            key={i}
                            className="flex-center bg-surface py-4"
                        >
                            <div className="size-5 animate-pulse rounded bg-hover" />
                        </div>
                    ))}
                </div>

                {/* Day Cells Grid (6 rows x 7 cols) */}
                <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: DAY_CELLS }).map((_, i) => {
                        const isEdgeEmpty = i === 0 || i >= 32
                        return (
                            <div
                                key={i}
                                className={[
                                    'flex-center py-4 min-h-14',
                                    isEdgeEmpty ? 'bg-surface/40' : 'bg-card/75',
                                ].join(' ')}
                            >
                                {!isEdgeEmpty && (
                                    <div
                                        className="size-5 animate-pulse bg-hover"
                                        style={{
                                            animationDelay: `${(i % 7) * 60}ms`,
                                        }}
                                    />
                                )}

                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Bottom Prev / Next Month Controls */}
            <div
                aria-hidden="true"
                className="my-8 flex-between"
            >
                <div className="size-12 animate-pulse bg-card" />
                <div className="size-12 animate-pulse bg-card" />
            </div>
        </div>
    )
}
