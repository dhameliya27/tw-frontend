'use client';

import { useState } from 'react';
import { CheckCircle2, Handshake, Ticket, Trophy } from 'lucide-react';
import { CONTACT_REASONS, CONTACT_TOPICS } from '@/data/content';

const ICONS = { ticket: Ticket, trophy: Trophy, handshake: Handshake };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactView() {
  const [v, setV] = useState({ first: '', last: '', email: '', topic: CONTACT_REASONS[0], ref: '', msg: '' });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const n = {};
    if (!v.first.trim()) n.first = 'Please enter your first name.';
    if (!v.last.trim()) n.last = 'Please enter your last name.';
    if (!EMAIL.test(v.email.trim())) n.email = 'Please enter a valid email address.';
    if (v.msg.trim().length < 10) n.msg = 'Please tell us a little more (at least 10 characters).';
    setErr(n);
    if (!Object.keys(n).length) setSent(true);
  };

  return (
    <div className="tw-contact">
      <div className="tw-contact__intro">
        <p className="tw-eyebrow">Let’s talk</p>
        <h1 className="tw-info__title">Contact us</h1>
        <p className="tw-contact__lead">Have a question about an event, ticket or sports booking? Our team is here to help you find the right solution.</p>
        <ul className="tw-contact__topics">
          {CONTACT_TOPICS.map((t) => {
            const Icon = ICONS[t.icon];
            return (
              <li key={t.title}>
                <span className="tw-contact__ico"><Icon size={16} aria-hidden="true" /></span>
                <div><b>{t.title}</b><p>{t.text}</p></div>
              </li>
            );
          })}
        </ul>
      </div>

      <form className="tw-contact__form" onSubmit={submit} noValidate>
        {sent ? (
          <div className="tw-contact__sent" role="status">
            <CheckCircle2 size={28} aria-hidden="true" />
            <h2>Message sent</h2>
            <p>Thanks, {v.first}. We’ll get back to you at {v.email} as soon as we can.</p>
          </div>
        ) : (
          <>
            <h2>Send us a message</h2>
            <p className="tw-contact__sub">Fill in the details below and tell us how we can help.</p>
            <Field id="c-first" label="First name" error={err.first}><input id="c-first" className={`tw-input${err.first ? ' is-invalid' : ''}`} placeholder="Enter your first name" value={v.first} onChange={set('first')} autoComplete="given-name" /></Field>
            <Field id="c-last" label="Last name" error={err.last}><input id="c-last" className={`tw-input${err.last ? ' is-invalid' : ''}`} placeholder="Enter your last name" value={v.last} onChange={set('last')} autoComplete="family-name" /></Field>
            <Field id="c-email" label="Email address" error={err.email}><input id="c-email" type="email" className={`tw-input${err.email ? ' is-invalid' : ''}`} placeholder="you@example.com" value={v.email} onChange={set('email')} autoComplete="email" /></Field>
            <Field id="c-topic" label="What can we help you with?"><select id="c-topic" className="tw-input" value={v.topic} onChange={set('topic')}>{CONTACT_REASONS.map((r) => <option key={r}>{r}</option>)}</select></Field>
            <Field id="c-ref" label="Booking reference (optional)"><input id="c-ref" className="tw-input" placeholder="Enter your booking ID, if applicable" value={v.ref} onChange={set('ref')} /></Field>
            <Field id="c-msg" label="Your message" error={err.msg}><textarea id="c-msg" rows={4} className={`tw-input tw-input--area${err.msg ? ' is-invalid' : ''}`} placeholder="Tell us a little about how we can help…" value={v.msg} onChange={set('msg')} /></Field>
            <button type="submit" className="tw-btn tw-btn--lg tw-btn--block">Send a message</button>
          </>
        )}
      </form>
    </div>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div className="tw-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className="tw-field__error" role="alert">{error}</span>}
    </div>
  );
}
