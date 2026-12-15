'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { INFO_NAV } from '@/data/content';

export default function InfoSidebar() {
  const pathname = usePathname();
  return (
    <aside className="tw-info__side">
      <nav aria-label="Help, reading and policies">
        {INFO_NAV.map((g) => (
          <div className="tw-info__group" key={g.title}>
            <h2>{g.title}</h2>
            <ul>
              {g.links.map(([label, href]) => {
                const on = pathname === href || (href !== '/about' && pathname.startsWith(`${href}/`));
                return (
                  <li key={label}>
                    <Link href={href} className={on ? 'is-active' : ''} aria-current={on ? 'page' : undefined}>
                      {label}
                      <ChevronRight size={12} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <p className="tw-info__copy">© 2026 Ticketwale. All rights reserved.</p>
    </aside>
  );
}
