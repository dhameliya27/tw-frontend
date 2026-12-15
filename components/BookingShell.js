'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, MapPin, ShieldCheck, CalendarDays } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

export function BookingBar({ backHref }) {
  const router = useRouter();
  return (
    <div className="tw-book__bar">
      {backHref ? (
        <Link href={backHref} className="tw-icon-btn tw-icon-btn--bare" aria-label="Go back"><ArrowLeft size={16} /></Link>
      ) : (
        <button type="button" className="tw-icon-btn tw-icon-btn--bare" aria-label="Go back" onClick={() => router.back()}><ArrowLeft size={16} /></button>
      )}
      <Logo height={28} />
    </div>
  );
}

export function BookingFooter() {
  return (
    <footer className="tw-book__footer">
      <span className="tw-secure-inline"><ShieldCheck aria-hidden="true" /> Secure booking</span>
      <ul>
        <li><Link href="/about">Privacy</Link></li>
        <li><Link href="/about">Terms &amp; Conditions</Link></li>
        <li><Link href="/about">Refund Policy</Link></li>
      </ul>
      <ThemeToggle />
    </footer>
  );
}

export function EventSummary({ event, dateLine }) {
  return (
    <div className="tw-summary">
      <div className="tw-summary__event">
        <div>
          <small><Image src="/images/organizers/emiep.webp" alt="" width={14} height={14} /> By {event.organizer}</small>
          <h2>{event.title}</h2>
        </div>
        <Image className="tw-summary__thumb" src={event.poster} alt="" width={100} height={76} />
      </div>
      <div className="tw-summary__where">
        {dateLine && <p><CalendarDays aria-hidden="true" /> {dateLine}</p>}
        <p><MapPin aria-hidden="true" /> {event.address}</p>
      </div>
    </div>
  );
}

export { ChevronRight };
