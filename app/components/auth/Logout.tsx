'use client'

import { signOut } from '@/app/actions/auth';

export default function Logout() {
    return (
        <button
            className='button'
            onClick={signOut}
        >
            Logout
        </button>
    );
} 