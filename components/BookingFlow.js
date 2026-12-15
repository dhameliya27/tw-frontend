'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronRight, Info, Minus, Plus, Settings2, Tag } from 'lucide-react';
import { BookingBar, EventSummary } from './BookingShell';
import { applyPromo } from '@/lib/api';
import { BOOKING_DATES, BOOKING_EVENT, OFFERS, TICKET_TYPES } from '@/data/mock';

function TicketRow({ t, qty, onChange }) {
  return (
    <div className={`tw-tkt${t.soldOut ? ' is-sold' : ''}`}>
      <div className="tw-tkt__info">
        <div className="tw-tkt__name">
          {t.name}
          <button type="button" aria-label={`About ${t.name}`} title={t.info}><Info aria-hidden="true" /></button>
        </div>
        <div className="tw-tkt__price">₹{t.price}</div>
      </div>
      <div className="tw-tkt__act">
        {t.soldOut ? (
          <span>Sold out</span>
        ) : qty === 0 ? (
          <button type="button" className="tw-add" onClick={() => onChange(1)}>Add Ticket</button>
        ) : (
          <div className="tw-stepper" role="group" aria-label={`Quantity for ${t.name}`}>
            <button type="button" aria-label="Decrease quantity" onClick={() => onChange(qty - 1)}><Minus /></button>
            <output aria-live="polite">{qty}</output>
            <button type="button" aria-label="Increase quantity" onClick={() => onChange(qty + 1)} disabled={qty >= 10}><Plus /></button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookingFlow({ slug }) {
  const router = useRouter();
  const [dayIdx, setDayIdx] = useState(0);
  const [time, setTime] = useState(BOOKING_DATES[0].times[0]);
  const [qty, setQty] = useState({});
  const [offersOpen, setOffersOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);
  const [promo, setPromo] = useState('');
  const [promoState, setPromoState] = useState({ status: 'idle', message: '' });

  const day = BOOKING_DATES[dayIdx];
  const count = useMemo(() => Object.values(qty).reduce((a, b) => a + b, 0), [qty]);
  const total = TICKET_TYPES.reduce((s, t) => s + (qty[t.id] || 0) * t.price, 0);

  const pickDay = (i) => {
    setDayIdx(i);
    setTime(BOOKING_DATES[i].times[0]);
  };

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
    const params = new URLSearchParams({ day: day.day, wd: day.weekday, time, qty: JSON.stringify(qty), ...(promoState.status === 'success' ? { promo: promo.trim().toUpperCase() } : {}) });
    router.push(`/book/${slug}/checkout?${params.toString()}`);
  };

  return (
    <div className="tw-book__split">
      <div className="tw-book__main">
        <div className="tw-book__col">
          <BookingBar backHref={`/events/${slug}`} />
          <h1 className="tw-book__h" style={{ marginBottom: 14 }}>Select Date &amp; time</h1>
          <div className="tw-dates" role="radiogroup" aria-label="Select a date">
            <div className="tw-month" aria-hidden="true"><b>JAN</b><span>2026</span></div>
            {BOOKING_DATES.map((d, i) => (
              <button key={d.day} type="button" role="radio" aria-checked={i === dayIdx} className={`tw-day${i === dayIdx ? ' is-active' : ''}`} onClick={() => pickDay(i)}>
                <b>{d.day}</b><span>{d.weekday}</span>
              </button>
            ))}
          </div>
          <div className="tw-times" role="radiogroup" aria-label="Select a time">
            {day.times.map((t) => (
              <button key={t} type="button" role="radio" aria-checked={t === time} className={`tw-time${t === time ? ' is-active' : ''}`} onClick={() => setTime(t)}>{t}</button>
            ))}
          </div>

          <h2 className="tw-book__h">Choose Tickets</h2>
          {TICKET_TYPES.map((t) => (
            <TicketRow key={t.id} t={t} qty={qty[t.id] || 0} onChange={(n) => setQty((q) => ({ ...q, [t.id]: Math.max(0, n) }))} />
          ))}
        </div>
      </div>

      <aside className="tw-book__side" aria-label="Order summary">
        <div className="tw-book__side-in">
          <EventSummary event={BOOKING_EVENT} dateLine={count === 0 ? BOOKING_EVENT.dateLine : undefined} />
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
          <button type="button" className="tw-btn tw-btn--lg tw-btn--block" disabled={count === 0} onClick={proceed}>
            Continue to Payment <ArrowRight size={12} aria-hidden="true" />
          </button>
          {count > 0 && <p className="tw-field__hint" style={{ textAlign: 'center', margin: 0 }} role="status">{count} ticket{count > 1 ? 's' : ''} · ₹{total.toLocaleString('en-IN')}</p>}
        </div>
      </aside>
    </div>
  );
}
