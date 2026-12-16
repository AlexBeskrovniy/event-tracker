import Link from 'next/link';
import { iconsStrokeWidth } from '@/lib/constants';
import { type CalendarDTO } from '@/lib/dal';
import Logout from "@/app/components/auth/Logout";
import { UserRound } from 'lucide-react';

type HeaderProps = {
    user: Exclude<CalendarDTO, undefined>['user']
}

export default function Header({ user }: HeaderProps) {
    return (
        <header className='flex-between py-4'>
            {user ? (
                <>
                    <div className='flex-center gap-4'>
                        <div className='h-8 w-8 rounded-full shrink-0 overflow-hidden'>
                            {user.image
                                ? <img
                                    className='h-full object-cover object-center'
                                    src={user.image}
                                    width="32"
                                    height="32"
                                    alt="User avatar"
                                />
                                : <div className='flex-center h-full bg-accent'>
                                    <UserRound className='size-5' strokeWidth={iconsStrokeWidth} />
                                </div>
                            }
                            
                        </div>
                        <Link href="/app" className='text-muted transition-colors hover:text-foreground'>
                            Calendars
                        </Link>
                    </div>
                    <Logout />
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
