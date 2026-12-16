 'use client';

import { useState, useEffect, useRef } from 'react';
import { iconsStrokeWidth } from '@/lib/constants';
import { UserRound } from 'lucide-react';
import { type HeaderProps } from '@/app/components/Header';
import Logout from '@/app/components/auth/Logout';

export default function UserAvatar({ user }: HeaderProps) {
    const [dropOpen, setDropOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!dropOpen) return;

        function handleOuterClick(e: PointerEvent) {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setDropOpen(false);
            }
        }

        document.addEventListener('pointerdown', handleOuterClick);
        return () => document.removeEventListener('pointerdown', handleOuterClick);
    }, [dropOpen]);

    return (
        <div className='relative z-1' ref={containerRef}>
            <button
                type='button'
                onClick={() => setDropOpen((prev) => !prev)}
                className='h-8 w-8 rounded-full overflow-hidden block cursor-pointer'
            >
                {user?.image ? (
                    <img
                                className='h-full object-cover object-center'
                                src={user.image}
                                width="32"
                                height="32"
                                alt="User avatar"
                    />
                ) : (
                    <div className='flex-center h-full bg-accent'>
                        <UserRound className='size-5' strokeWidth={iconsStrokeWidth} />
                    </div>
                )}
            </button>

            {dropOpen && (
                <div className='absolute top-[150%] right-0 bg-surface border border-border h-32 w-62 flex flex-col justify-between'>
                    <div className='p-4'>
                        <p className='truncate'>{user?.name}</p>
                        <p className='text-muted truncate'>{user?.email}</p>
                    </div>
                    <Logout />
                </div>
            )}
        </div>
    );
}
