'use client';

import { useTransition } from "react";
import { deleteCalendar } from "@/app/actions/calendars";
import { Trash2 } from "lucide-react";
import Spinner from "@/app/components/ui/Spinner";
import { iconsStrokeWidth } from "@/lib/constants";

type DeleteCalendarProps = {
    id: string;
    name: string;
}

export default function DeleteCalendar({ id, name }: DeleteCalendarProps) {
    const [isPending, startTransition] = useTransition();

    async function handleDelete() {
        if (isPending) return;
        const confirmed = window.confirm(`Are you sure? This will permanently delete your ${name} calendar and all events under it.`);
        if (!confirmed) return;

        startTransition(async () => {
            try {
                const result = await deleteCalendar(id)

                if (!result.success) {
                    throw new Error(result.error || 'Failed to delete event')
                }
            } catch (err) {
                console.error(err);
            }
        })
    }

    return (
        <button
            type="button"
            aria-label="Delete event"
            title="Delete"
            disabled={isPending}
            onClick={(e) => {
                e.stopPropagation();
                handleDelete();
            }}
            className={[
                'inline-flex size-8 items-center justify-center rounded-lg',
                'bg-transparent text-muted opacity-35 transition-all duration-150',
                'group-hover:opacity-80 hover:opacity-100! hover:bg-danger-soft hover:text-danger',
                'active:scale-90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/50',
            ].join(' ')}
        >
            {isPending
                ? <Spinner />
                : <Trash2 className='size-4' strokeWidth={iconsStrokeWidth} />
            }
        </button>

    );
}
