'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Building2, CheckCircle2, ChevronRight, CreditCard, Landmark, Search, X, XCircle } from 'lucide-react';
import { submitPayment } from '@/lib/api';
import { inr } from '@/lib/format';
import { BANKS } from '@/data/mock';

const TABS = [
  { id: 'upi', label: 'UPI', Icon: Landmark },
  { id: 'card', label: 'Credit/Debit card', Icon: CreditCard },
  { id: 'bank', label: 'Net Banking', Icon: Building2 },
];

const UPI_RE = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/;

function luhn(num) {
  let sum = 0;
  let alt = false;
  for (let i = num.length - 1; i >= 0; i -= 1) {
    let n = Number(num[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function validate(tab, f) {
  const e = {};
  if (tab === 'upi') {
    if (!UPI_RE.test(f.upi.trim())) e.upi = 'Enter a valid UPI ID, for example name@bank.';
  } else if (tab === 'card') {
    const digits = f.number.replace(/\s/g, '');
    if (!/^\d{16}$/.test(digits) || !luhn(digits)) e.number = 'Enter a valid 16-digit card number.';
    if (f.name.trim().length < 2) e.name = 'Enter the name on the card.';
    const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(f.expiry);
    const now = new Date();
    if (!m || Number(m[1]) < 1 || Number(m[1]) > 12 || new Date(2000 + Number(m[2]), Number(m[1]), 0, 23, 59) < now) e.expiry = 'Enter a valid future expiry (MM / YY).';
    if (!/^\d{3,4}$/.test(f.cvv)) e.cvv = 'Enter the 3 or 4 digit CVV.';
  } else if (!f.bank) {
    e.bank = 'Select a bank to continue.';
  }
  return e;
}

function Field({ prefix, id, label, error, ...rest }) {
  return (
    <div className="tw-field">
      <label htmlFor={`${prefix}-${id}`}>{label}</label>
      <input id={`${prefix}-${id}`} className={`tw-input${error ? ' is-invalid' : ''}`} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${prefix}-${id}-e` : undefined} {...rest} />
      {error && <span className="tw-field__error" id={`${prefix}-${id}-e`}>{error}</span>}
    </div>
  );
}

export default function PaymentModal({ amount, onClose, orderRef }) {
  const titleId = useId();
  const dialog = useRef(null);
  const [tab, setTab] = useState('upi');
  const [form, setForm] = useState({ upi: '', number: '', name: '', expiry: '', cvv: '', save: false, bank: '', bankQuery: '' });
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState('form'); // form | processing | success | failed
  const [bookingId, setBookingId] = useState('');

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = dialog.current?.querySelector('input, button');
    first?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && phase !== 'processing') onClose();
    if (e.key !== 'Tab') return;
    const nodes = dialog.current.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]');
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const set = (k) => (e) => {
    let v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (k === 'number') v = v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (k === 'cvv') v = v.replace(/\D/g, '').slice(0, 4);
    if (k === 'expiry') {
      v = v.replace(/[^\d/]/g, '').replace(/^(\d{2})(\d)/, '$1 / $2').slice(0, 7);
    }
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const pay = async () => {
    const errs = validate(tab, form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      dialog.current?.querySelector('[aria-invalid="true"], .tw-bank-error')?.focus?.();
      return;
    }
    setPhase('processing');
    try {
      const res = await submitPayment({ method: tab, amount, order: orderRef });
      setBookingId(res.bookingId);
      setPhase('success');
    } catch {
      setPhase('failed');
    }
  };

  const banks = BANKS.all.filter((b) => b.name.toLowerCase().includes(form.bankQuery.toLowerCase()));
  const popular = BANKS.popular.filter((b) => b.name.toLowerCase().includes(form.bankQuery.toLowerCase()));

  return (
    <div className="tw-modal-layer" onMouseDown={(e) => e.target === e.currentTarget && phase !== 'processing' && onClose()}>
      <div className="tw-modal" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialog} onKeyDown={onKeyDown}>
        <div className="tw-modal__head">
          <h2 id={titleId}>Amount to pay: {inr(amount)}</h2>
          <p>Choose your preferred payment method to confirm your booking.</p>
          <button type="button" className="tw-modal__close" aria-label="Close payment" onClick={onClose} disabled={phase === 'processing'}><X size={16} /></button>
        </div>

        {phase === 'success' && (
          <div className="tw-state tw-state--ok" role="status">
            <CheckCircle2 aria-hidden="true" />
            <h3>Booking confirmed</h3>
            <p>Your booking ID is <b>{bookingId}</b>. A confirmation has been emailed to you.</p>
            <Link href="/events" className="tw-btn">Explore more events</Link>
          </div>
        )}

        {phase === 'failed' && (
          <div className="tw-state tw-state--err" role="alert">
            <XCircle aria-hidden="true" />
            <h3>Payment didn’t go through</h3>
            <p>You haven’t been charged. Please try again or use another method.</p>
            <button type="button" className="tw-btn" onClick={() => setPhase('form')}>Try again</button>
          </div>
        )}

        {(phase === 'form' || phase === 'processing') && (
          <div className="tw-modal__body">
            <div className="tw-modal__tabs" role="tablist" aria-label="Payment methods" aria-orientation="vertical">
              {TABS.map(({ id, label, Icon }) => (
                <button key={id} type="button" role="tab" id={`${titleId}-tab-${id}`} aria-selected={tab === id} aria-controls={`${titleId}-pane`} className={`tw-modal__tab${tab === id ? ' is-active' : ''}`} onClick={() => { setTab(id); setErrors({}); }}>
                  <Icon aria-hidden="true" /> {label}
                </button>
              ))}
            </div>

            <div className="tw-modal__pane tw-pane" role="tabpanel" id={`${titleId}-pane`} aria-labelledby={`${titleId}-tab-${tab}`}>
              {tab === 'upi' && (
                <>
                  <div className="tw-pane-head">
                    <Image src="/images/payments/upi.png" alt="UPI" width={38} height={38} />
                    <div><h3>UPI</h3><p>Pay using any supported UPI app.</p></div>
                  </div>
                  <Field prefix={titleId} id="upi" label="Enter UPI ID" placeholder="yourname@bank" value={form.upi} onChange={set('upi')} error={errors.upi} autoComplete="off" inputMode="email" />
                  <div className="tw-or" aria-hidden="true">OR</div>
                  <div className="tw-upi-qr">
                    <div className="tw-upi-qr__img"><Image src="/images/misc/qr.webp" alt="UPI QR code" width={110} height={110} /></div>
                    <div className="tw-upi-qr__text">
                      <h4>Scan the QR using any UPI app</h4>
                      <div className="tw-upi-apps">
                        <Image src="/images/payments/gpay.png" alt="Google Pay" width={40} height={12} />
                        <Image src="/images/payments/phonepe.png" alt="PhonePe" width={40} height={12} />
                        <Image src="/images/payments/upi-wide.png" alt="UPI" width={30} height={12} />
                        <Image src="/images/payments/paytm.png" alt="Paytm" width={34} height={12} />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {tab === 'card' && (
                <>
                  <div className="tw-pane-head"><div><h3>Credit / Debit Card</h3><p>Pay using your card details.</p></div></div>
                  <Field prefix={titleId} id="num" label="Card number" placeholder="1234 5678 9012 3456" inputMode="numeric" autoComplete="cc-number" value={form.number} onChange={set('number')} error={errors.number} />
                  <Field prefix={titleId} id="name" label="Cardholder name" placeholder="Name on card" autoComplete="cc-name" value={form.name} onChange={set('name')} error={errors.name} />
                  <div className="tw-two">
                    <Field prefix={titleId} id="exp" label="Expiry date" placeholder="MM / YY" inputMode="numeric" autoComplete="cc-exp" value={form.expiry} onChange={set('expiry')} error={errors.expiry} />
                    <Field prefix={titleId} id="cvv" label="CVV" placeholder="•••" inputMode="numeric" autoComplete="cc-csc" type="password" value={form.cvv} onChange={set('cvv')} error={errors.cvv} />
                  </div>
                </>
              )}

              {tab === 'bank' && (
                <>
                  <div className="tw-pane-head"><div><h3>Net Banking</h3><p>Pay directly through your bank.</p></div></div>
                  <div className="tw-search" style={{ marginBottom: 10 }}>
                    <Search size={12} aria-hidden="true" />
                    <input type="search" placeholder="Search with bank name" aria-label="Search with bank name" value={form.bankQuery} onChange={set('bankQuery')} />
                  </div>
                  {errors.bank && <span className="tw-field__error tw-bank-error" role="alert" tabIndex={-1}>{errors.bank}</span>}
                  <div className="tw-bank-grid" role="radiogroup" aria-label="Popular banks">
                    {popular.map((b) => (
                      <button key={b.name} type="button" role="radio" aria-checked={form.bank === b.name} className={`tw-bank-chip${form.bank === b.name ? ' is-active' : ''}`} onClick={() => { setForm((f) => ({ ...f, bank: b.name })); setErrors({}); }}>
                        <Image src={b.logo} alt="" width={28} height={14} /> {b.name}
                      </button>
                    ))}
                  </div>
                  <div className="tw-bank-label">All banks</div>
                  <div role="radiogroup" aria-label="All banks">
                    {banks.map((b) => (
                      <button key={b.name} type="button" role="radio" aria-checked={form.bank === b.name} className={`tw-bank-row${form.bank === b.name ? ' is-active' : ''}`} onClick={() => { setForm((f) => ({ ...f, bank: b.name })); setErrors({}); }}>
                        <Image src={b.logo} alt="" width={11} height={11} /> {b.name} <ChevronRight aria-hidden="true" />
                      </button>
                    ))}
                    {banks.length + popular.length === 0 && <p className="tw-empty">No banks match “{form.bankQuery}”.</p>}
                  </div>
                </>
              )}

              <div className="tw-pane-foot">
                {tab === 'card' ? (
                  <label className="tw-check"><input type="checkbox" checked={form.save} onChange={set('save')} /> Save my card info</label>
                ) : <span />}
                <button type="button" className="tw-btn tw-btn--lg" onClick={pay} disabled={phase === 'processing'} aria-busy={phase === 'processing'}>
                  {phase === 'processing' ? (<><span className="tw-spinner" aria-hidden="true" /> Processing…</>) : 'Pay Now'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
