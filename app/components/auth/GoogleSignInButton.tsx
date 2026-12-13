'use client';

import { authClient } from '@/lib/auth/client';

export function GoogleSignInButton() {
  const handleSignIn = async () => {
    await authClient.signIn.social({
      provider: 'google',
      callbackURL: '/app',
      newUserCallbackURL: '/app'
    });
  };

  return (
    <button
        className='bg-accent text-foreground'
        onClick={handleSignIn}
    >
        Sign in with <span className='text-amber-600'>Google</span>
    </button>
  );
}
