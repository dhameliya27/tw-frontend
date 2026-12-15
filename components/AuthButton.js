'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const KEY = 'tw-session';

/**
 * Mock session flag in localStorage. Signing in goes through /login and /verify-otp
 * (components/AuthForms.js); replace both with your auth provider when a backend is available.
 */
export default function AuthButton() {
  const router = useRouter();
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    try {
      setSignedIn(localStorage.getItem(KEY) === '1');
    } catch {}
  }, []);

  const toggle = () => {
    if (!signedIn) return router.push('/login');
    const next = !signedIn;
    setSignedIn(next);
    try {
      localStorage.setItem(KEY, next ? '1' : '0');
    } catch {}
  };

  return (
    <button type="button" className="tw-signin" onClick={toggle} suppressHydrationWarning>
      {signedIn ? 'Sign out' : 'Sign in'}
    </button>
  );
}
