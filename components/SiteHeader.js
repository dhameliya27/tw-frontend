'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import Logo from './Logo';
import CityPicker from './CityPicker';
import ThemeToggle from './ThemeToggle';
import AuthButton from './AuthButton';
import { NAV_LINKS } from '@/data/mock';

export default function SiteHeader({ variant = 'full' }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menu]);

  const isActive = (l) => (l.match === 'exact' ? pathname === l.href : pathname.startsWith(l.href));
  const plain = variant === 'plain';

  return (
    <header className={`tw-header${plain ? ' tw-header--plain' : ''}`}>
      <div className="tw-container tw-header__inner">
        <Logo />
        {!plain && (
          <nav className="tw-nav" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={`tw-nav__link${isActive(l) ? ' is-active' : ''}`} aria-current={isActive(l) ? 'page' : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="tw-header__actions">
          {!plain && (
            <>
              <Link href="/events?focus=search" className="tw-icon-btn tw-icon-btn--bare" aria-label="Search events">
                <img src="/images/icons/search.svg" alt="Search" width="18" height="18" />
              </Link>
              <CityPicker />
              <span className="tw-header__sep" aria-hidden="true" />
            </>
          )}
          <Link href="/about#get-started" className="tw-text-link">Become an Organizer</Link>
          <AuthButton />
          {/* <ThemeToggle /> */}
          {!plain && (
            <button type="button" className="tw-icon-btn tw-burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
              {menu ? <X size={16} /> : <Menu size={16} />}
            </button>
          )}
        </div>
      </div>
      {menu && !plain && (
        <nav className="tw-mobile-nav" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l) ? 'is-active' : ''}>{l.label}</Link>
          ))}
          <Link href="/events?focus=search">Search events</Link>
          <Link href="/about#get-started">Become an Organizer</Link>
        </nav>
      )}
    </header>
  );
}
