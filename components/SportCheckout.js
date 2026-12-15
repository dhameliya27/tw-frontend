'use client';

import { useId, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertTriangle, ArrowRight, CalendarDays, ChevronDown, Clock } from 'lucide-react';
import { BookingBar } from './BookingShell';
import { SportSummary } from './SportBookingFlow';
import PaymentModal from './PaymentModal';
import { computeBilling, inr } from '@/lib/format';
import { SPORT_COURTS, SPORT_SLOTS, SPORT_VENUES } from '@/data/mock';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WD = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };

export default function SportCheckout({ slug }) {
  const params = useSearchParams();
  const id = useId();
  const venue = SPORT_VENUES.find((v) => v.slug === slug);
  const slots = (params.get('slots') || '').split(',').filter((s) => SPORT_SLOTS.includes(s));
  const court = SPORT_COURTS.find((c) => c.id === params.get('court'));
  const day = params.get('day') || '21';
  const wd = WD[params.get('wd')] || 'Wednesday';
  const bill = computeBilling(slots.length * venue.price);

  const [contact, setContact] = useState({ name: '', email: '' });
  const [touched, setTouched] = useState({});
  const [contactOpen, setContactOpen] = useState(true);
  const [billOpen, setBillOpen] = useState(true);
  const [payOpen, setPayOpen] = useState(false);

  const errs = {
    name: contact.name.trim().length < 2 ? 'Enter your full name.' : '',
    email: !EMAIL_RE.test(contact.email.trim()) ? 'Enter a valid email address.' : '',
  };
  const valid = !errs.name && !errs.email;

  if (slots.length === 0 || !court) {
    return (
      <div className="tw-container tw-no-results" style={{ margin: '64px auto', maxWidth: 520 }}>
        <p style={{ fontWeight: 600, color: 'var(--tw-text)', margin: 0 }}>No slot selected</p>
        <p style={{ margin: '4px 0 0' }}>Choose a date, timeslot and court to continue.</p>
        <a className="tw-btn" href={`/sports/${slug}/book`}>Choose timeslots</a>
      </div>
    );
  }

  return (
    <div className="tw-book__split">
      <div className="tw-book__main">
        <div className="tw-book__col">
          <BookingBar backHref={`/sports/${slug}/book`} />

          <section className={`tw-accordion${valid ? '' : ' is-error'}`} aria-labelledby={`${id}-ch`}>
            <button type="button" className="tw-accordion__head" id={`${id}-ch`} aria-expanded={contactOpen} aria-controls={`${id}-cb`} onClick={() => setContactOpen((o) => !o)}>
              {!valid && <AlertTriangle aria-hidden="true" />}
              <span><b>Contact details</b><small>Where should we send your booking confirmation?</small></span>
              <ChevronDown className="tw-accordion__chev" aria-hidden="true" />
            </button>
            {contactOpen && (
              <div className="tw-accordion__body" id={`${id}-cb`}>
                <div className="tw-field">
                  <label htmlFor={`${id}-n`}>Full name</label>
                  <input id={`${id}-n`} className={`tw-input${touched.name && errs.name ? ' is-invalid' : ''}`} placeholder="Enter your full name" autoComplete="name" value={contact.name} aria-invalid={touched.name && errs.name ? 'true' : undefined} onChange={(e) => setContact({ ...contact, name: e.target.value })} onBlur={() => setTouched((t) => ({ ...t, name: true }))} />
                  {touched.name && errs.name && <span className="tw-field__error">{errs.name}</span>}
                </div>
                <div className="tw-field">
                  <label htmlFor={`${id}-e`}>Email address</label>
                  <input id={`${id}-e`} type="email" className={`tw-input${touched.email && errs.email ? ' is-invalid' : ''}`} placeholder="Enter your email" autoComplete="email" value={contact.email} aria-invalid={touched.email && errs.email ? 'true' : undefined} onChange={(e) => setContact({ ...contact, email: e.target.value })} onBlur={() => setTouched((t) => ({ ...t, email: true }))} />
                  {touched.email && errs.email ? <span className="tw-field__error">{errs.email}</span> : <span className="tw-field__hint">We’ll email you booking confirmation and invoices</span>}
                </div>
              </div>
            )}
          </section>

          <h2 className="tw-book__h" style={{ marginTop: 34 }}>Selected Date &amp; Time</h2>
          <div className="tw-row-card tw-readout">
            <CalendarDays aria-hidden="true" />
            <div>Selected Date<b>{wd}, {day} January</b></div>
          </div>
          <div className="tw-row-card tw-readout" style={{ marginTop: 8 }}>
            <Clock aria-hidden="true" />
            <div>Selected Time<b>{slots.join(', ')} · {court.name}</b></div>
          </div>
        </div>
      </div>

      <aside className="tw-book__side" aria-label="Billing summary">
        <div className="tw-book__side-in">
          <SportSummary venue={venue} />
          <div className="tw-bill">
            <button type="button" className="tw-bill__toggle" aria-expanded={billOpen} aria-controls={`${id}-bill`} onClick={() => setBillOpen((o) => !o)}>
              <span><b>{billOpen ? 'Billing Summary' : 'Total Payable'}</b>{!billOpen && <small>Inclusive of listed charges</small>}</span>
              <span className="tw-bill__amt">{!billOpen && inr(bill.total)}<ChevronDown aria-hidden="true" /></span>
            </button>
            {billOpen && (
              <div className="tw-bill__body" id={`${id}-bill`}>
                <div className="tw-bill__line tw-bill__line--head" style={{ marginTop: 10 }}><span>Order amount</span><span>{inr(bill.order)}</span></div>
                <div className="tw-bill__line tw-bill__line--sub"><span>Base amount</span><span>{inr(bill.base)}</span></div>
                <div className="tw-bill__line tw-bill__line--sub"><span>Taxes on base amount</span><span>{inr(bill.tax)}</span></div>
                <div className="tw-bill__line tw-bill__line--head"><span>Fees and charges</span><span>{inr(bill.fees)}</span></div>
                <div className="tw-bill__line tw-bill__line--sub"><span>Base fee</span><span>{inr(bill.baseFee)}</span></div>
                <div className="tw-bill__line tw-bill__line--sub"><span>GST on base fee</span><span>{inr(bill.gst)}</span></div>
                <div style={{ borderTop: '1px dashed var(--tw-border-strong)', marginTop: 8 }} />
                <div className="tw-bill__line" style={{ alignItems: 'center', padding: '12px 0 8px' }}>
                  <span><b style={{ fontFamily: 'var(--tw-font-title)', fontSize: '0.75rem' }}>Total Payable</b><br /><small style={{ color: 'var(--tw-muted)' }}>Inclusive of listed charges</small></span>
                  <b style={{ fontFamily: 'var(--tw-font-title)', fontSize: '0.9375rem' }}>{inr(bill.total)}</b>
                </div>
              </div>
            )}
          </div>
          <button type="button" className="tw-btn tw-btn--lg tw-btn--block tw-pay-btn" disabled={!valid} onClick={() => setPayOpen(true)}>
            Continue to Payment <ArrowRight size={12} aria-hidden="true" />
          </button>
          {!valid && <p className="tw-field__hint" style={{ textAlign: 'center', margin: 0 }} role="status">Add your contact details to enable payment.</p>}
        </div>
      </aside>

      {payOpen && <PaymentModal amount={bill.total} orderRef={{ slug, slots, court: court.id, contact }} onClose={() => setPayOpen(false)} />}
    </div>
  );
}
