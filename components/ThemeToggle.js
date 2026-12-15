'use client';

import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const KEY = 'tw-theme';

export default function ThemeToggle() {
  // Follow system changes only while the user has no saved preference.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      try {
        if (localStorage.getItem(KEY)) return;
      } catch {}
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem(KEY, next);
    } catch {}
  };

  return (
    <button type="button" className="tw-icon-btn tw-icon-btn--bare tw-theme" onClick={toggle} aria-label="Toggle light and dark theme" title="Toggle theme">
      <Sun className="tw-theme__sun" size={16} aria-hidden="true" />
      <Moon className="tw-theme__moon" size={16} aria-hidden="true" />
    </button>
  );
}
