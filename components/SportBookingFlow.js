'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, ChevronRight, MapPin, Minus, Plus, Settings2, Tag } from 'lucide-react';
import { BookingBar } from './BookingShell';
import { applyPromo } from '@/lib/api';
import { BOOKING_DATES, OFFERS, SPORT_COURTS, SPORT_SLOTS, SPORT_VENUES } from '@/data/mock';

export function SportSummary({ venue }) {
  return (
    <div className="tw-summary">
      <div className="tw-summary__event">
        <div><h2>{venue.title}</h2></div>
        <Image className="tw-summary__thumb" src={venue.thumb} alt="" width={100} height={76} />
      </div>
      <div className="tw-summary__where">
        <p><MapPin aria-hidden="true" /> {venue.address}</p>
      </div>
    </div>
  );
}

export default function SportBookingFlow({ slug }) {
  const router = useRouter();
  const venue = SPORT_VENUES.find((v) => v.slug === slug);
  const [dayIdx, setDayIdx] = useState(0);
  const [hours, setHours] = useState(2);
  const [slots, setSlots] = useState([]);
  const [court, setCourt] = useState(null);
  const [offersOpen, setOffersOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);
  const [promo, setPromo] = useState('');
  const [promoState, setPromoState] = useState({ status: 'idle', message: '' });

  const day = BOOKING_DATES[dayIdx];
  const ready = slots.length > 0 && court;

  const changeHours = (n) => {
    setHours(n);
    setSlots((s) => s.slice(-n));
  };
  const toggleSlot = (s) =>
    setSlots((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s].slice(-hours)));
  const sortedSlots = SPORT_SLOTS.filter((s) => slots.includes(s));

  const submitPromo = async (e) => {
    e.preventDefault();
    if (!promo.trim()) {
      setPromoState({ status: 'error', message: 'Enter a promo code.' });
      return;
    }
    setPromoState({ status: 'loading', message: '' });
    try {
      const hit = await applyPromo(promo);
      setPromoState({ status: 'success', message: `${hit.code} applied: ${hit.title}` });
    } catch (err) {
      setPromoState({ status: 'error', message: err.message });
    }
  };

  const proceed = () => {
    const params = new URLSearchParams({
      day: day.day,
      wd: day.weekday,
      slots: sortedSlots.join(','),
      court,
      ...(promoState.status === 'success' ? { promo: promo.trim().toUpperCase() } : {}),
    });
    router.push(`/sports/${slug}/checkout?${params.toString()}`);
  };

  return (
    <div className="tw-book__split">
      <div className="tw-book__main">
        <div className="tw-book__col">
          <BookingBar backHref={`/sports/${slug}`} />
          <h1 className="tw-book__h" style={{ marginBottom: 14 }}>Select Date &amp; time</h1>
          <div className="tw-dates" role="radiogroup" aria-label="Select a date" style={{ marginBottom: 28 }}>
            <div className="tw-month" aria-hidden="true"><b>JAN</b><span>2026</span></div>
            {BOOKING_DATES.map((d, i) => (
              <button key={d.day} type="button" role="radio" aria-checked={i === dayIdx} className={`tw-day${i === dayIdx ? ' is-active' : ''}`} onClick={() => setDayIdx(i)}>
                <b>{d.day}</b><span>{d.weekday}</span>
              </button>
            ))}
          </div>

          <h2 className="tw-book__h" style={{ marginBottom: 12 }}>Available timeslots</h2>
          <div className="tw-dur" role="group" aria-label="Duration">
            <button type="button" aria-label="Decrease duration" onClick={() => changeHours(hours - 1)} disabled={hours <= 1}><Minus /></button>
            <output aria-live="polite">{hours} hr</output>
            <button type="button" aria-label="Increase duration" onClick={() => changeHours(hours + 1)} disabled={hours >= SPORT_SLOTS.length}><Plus /></button>
          </div>
          <div className="tw-slots">
            {SPORT_SLOTS.map((s) => {
              const on = slots.includes(s);
              return (
                <button key={s} type="button" role="checkbox" aria-checked={on} className={`tw-slot${on ? ' is-active' : ''}`} onClick={() => toggleSlot(s)}>
                  {s}
                  <span className="tw-slot__box">{on && <Check aria-hidden="true" />}</span>
                </button>
              );
            })}
          </div>

          {slots.length > 0 && (
            <>
              <h2 className="tw-book__h" style={{ marginBottom: 12 }}>Select court</h2>
              <div className="tw-courts" role="radiogroup" aria-label="Select court">
                {SPORT_COURTS.map((c) => (
                  <button key={c.id} type="button" role="radio" aria-checked={court === c.id} className={`tw-court${court === c.id ? ' is-active' : ''}`} onClick={() => setCourt(c.id)}>
                    <b>{c.name}</b><span>{c.info}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <aside className="tw-book__side" aria-label="Order summary">
        <div className="tw-book__side-in">
          <SportSummary venue={venue} />
          <div className="tw-row-card">
            <button type="button" className="tw-row-btn" aria-expanded={offersOpen} onClick={() => setOffersOpen((o) => !o)}>
              <Settings2 aria-hidden="true" />
              <span><b>Offers &amp; deals</b><small>View available offers</small></span>
              <ChevronRight aria-hidden="true" />
            </button>
            {offersOpen && (
              <ul style={{ listStyle: 'none', margin: 0, padding: '4px 14px 10px', display: 'grid', gap: 8, fontSize: '0.625rem' }}>
                {OFFERS.map((o) => (
                  <li key={o.code}>
                    <button type="button" className="tw-chip" onClick={() => { setPromo(o.code); setPromoOpen(true); }}>{o.code}</button> {o.title}
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="tw-row-btn" aria-expanded={promoOpen} onClick={() => setPromoOpen((o) => !o)}>
              <Tag aria-hidden="true" />
              <b>Add promo code</b>
              <ChevronRight aria-hidden="true" />
            </button>
            {promoOpen && (
              <form className="tw-promo" onSubmit={submitPromo} noValidate>
                <div className="tw-promo__row">
                  <input className={`tw-input${promoState.status === 'error' ? ' is-invalid' : ''}`} value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Enter promo code" aria-label="Promo code" />
                  <button className="tw-btn" type="submit" disabled={promoState.status === 'loading'}>{promoState.status === 'loading' ? <span className="tw-spinner" aria-label="Checking" /> : 'Apply'}</button>
                </div>
                {promoState.message && <span role="status" className={promoState.status === 'error' ? 'tw-field__error' : 'tw-field__hint'} style={promoState.status === 'success' ? { color: 'var(--tw-success)' } : undefined}>{promoState.message}</span>}
              </form>
            )}
          </div>
          <button type="button" className="tw-btn tw-btn--lg tw-btn--block" disabled={!ready} onClick={proceed}>
            Continue to Payment <ArrowRight size={12} aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
}
