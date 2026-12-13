type DaySkeletonProps = {
    count?: number
}

export function DaySkeleton({ count = 5 }: DaySkeletonProps) {
    return (
        <div
            role="status"
            aria-label="Loading day events"
            className="mx-auto w-full"
        >
            <span className="sr-only">Loading day events...</span>

            {/* Back + Date */}
            <div
                aria-hidden="true"
                className="flex-between gap-4 py-8"
            >
                <div className="flex items-center gap-2">
                    <div className="size-4 animate-pulse rounded bg-card" />
                    <div className="h-4 w-11 animate-pulse rounded bg-card" />
                </div>
                <div className="h-5 w-36 animate-pulse rounded bg-card sm:w-56" />
            </div>

            <div aria-hidden="true" className="flex flex-col gap-2">
                {Array.from({ length: count }).map((_, i) => (
                    <div
                        key={i}
                        className="flex items-start gap-3 border border-border bg-card/75 py-3.5 pl-3.5 pr-2.5"
                    >
                        {/* Checkbox */}
                        <div
                            className="size-6 shrink-0 animate-pulse rounded-full border-[1.75px] border-checkbox-border/60 bg-hover/30"
                            style={{ animationDelay: `${i * 75}ms` }}
                        />

                        {/* Title, badge, description */}
                        <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
                            <div className="flex-center flex-wrap gap-2">
                                <div
                                    className="h-4 w-24 animate-pulse rounded bg-hover sm:w-36"
                                    style={{ animationDelay: `${i * 75}ms` }}
                                />
                                <div
                                    className="h-5 w-14 animate-pulse rounded-full bg-hover/80"
                                    style={{ animationDelay: `${i * 75 + 40}ms` }}
                                />
                            </div>

                            <div
                                className="h-3.5 w-32 animate-pulse rounded bg-hover/60 sm:w-48"
                                style={{ animationDelay: `${i * 75 + 60}ms` }}
                            />
                        </div>

                        {/* Edit + Delete */}
                        <div className="-mt-1 flex shrink-0 items-center gap-0.5">
                            <div className="flex-center size-8">
                                <div
                                    className="size-4 animate-pulse rounded bg-hover/50"
                                    style={{ animationDelay: `${i * 75}ms` }}
                                />
                            </div>
                            <div className="flex-center size-8">
                                <div
                                    className="size-4 animate-pulse rounded bg-hover/50"
                                    style={{ animationDelay: `${i * 75 + 40}ms` }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
