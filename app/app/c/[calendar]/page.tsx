import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { getCurrentMonthParam } from '@/lib/helpers'
import { io } from 'next/cache'

type Props = {
    params: Promise<{ calendar: string }>
}

export default function CalendarPage({ params }: Props) {
    return (
        <Suspense fallback={null}>
            <RedirectToCurrentMonth params={params} />
        </Suspense>
    )
}

async function RedirectToCurrentMonth({ params }: Props): Promise<null> {
    const { calendar } = await params
    await io();
    redirect(`/app/c/${calendar}/${getCurrentMonthParam()}`)
}
