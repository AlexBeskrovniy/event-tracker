import Link from 'next/link';
import { type CalendarDTO } from '@/lib/dal';
import UserAvatar from '@/app/components/UserAvatar';

export type HeaderProps = {
    user: Exclude<CalendarDTO, undefined>['user']
}

export default function Header({ user }: HeaderProps) {
    return (
        <header className='flex-between py-4'>
            {user ? (
                <>
                    <Link href="/app" className='text-muted transition-colors hover:text-foreground'>
                        Calendars
                    </Link>
                    <UserAvatar user={user} />
                </>
            ) : (
                <>
                    <Link href="/" className='text-sm font-semibold text-foreground'>
                        Event Tracker
                    </Link>
                    <nav className='flex items-center gap-4 text-sm'>
                        <Link href="/auth/signin" className='text-muted transition-colors hover:text-foreground'>
                            Sign In
                        </Link>
                        <Link href="/auth/signup" className='button'>
                            Sign Up
                        </Link>
                    </nav>
                </>
            )}
        </header>
    );
}
