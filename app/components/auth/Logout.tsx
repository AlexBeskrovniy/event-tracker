'use client'

import { signOut } from '@/app/actions/auth';

export default function Logout() {
    return (
        <button
            className='button w-full'
            onClick={signOut}
        >
            Logout
        </button>
    );
} 