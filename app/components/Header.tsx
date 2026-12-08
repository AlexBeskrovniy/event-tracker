import Link from 'next/link';
import { iconsStrokeWidth } from '@/lib/constants';
import Logout from "@/app/components/auth/Logout";
import { UserRound } from 'lucide-react';

type HeaderProps = {
    user: Record<string, any> | null
}

export default function Header({ user }: HeaderProps) {
    return (
        <header className='flex-between py-4'>
            {user ? (
                <>
                   <div className="h-8 w-8 rounded-full shrink-0 overflow-hidden">
                        {user.image
                            ? <img className="h-full object-cover object-center" src={user.image} alt="Avatar" />
                            : <div className="flex-center h-full bg-accent">
                                <UserRound className='size-5' strokeWidth={iconsStrokeWidth} />
                            </div>
                        }
                        
                    </div>
                    <div className="text-sm">
                        <Logout />
                    </div>
                </>
            ) : (
                <>
                    <nav>
                        <Link href="/auth/signin">Sign In</Link>
                        <Link href="/auth/signup">Sign Up</Link>
                    </nav>
                </>
            )}
        </header>
    );
}
