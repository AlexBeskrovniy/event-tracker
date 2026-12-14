'use client';

import { authClient } from '@/lib/auth/client';
import { useState } from 'react';

export function GoogleSignInButton() {
    const [loading, setLoading] = useState(false);
  // const handleSignIn = async () => {
  //   await authClient.signIn.social({
  //     provider: 'google',
  //     callbackURL: '/app',
  //     newUserCallbackURL: '/app'
  //   });
  // };

  const handleSignIn = async () => {
    setLoading(true);
    try {
        await authClient.signIn.social({
            provider: 'google',
            callbackURL: '/app',
            newUserCallbackURL: '/app',
        });
    } catch (err) {
        console.error(err);
        setLoading(false);
    }
};

  return (
    <button
        className='button'
        onClick={handleSignIn}
        disabled={loading}
    >
        Sign in with <span className='text-accent-gradient'>Google</span>
    </button>
  );
}
