'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, Pencil } from 'lucide-react';
import { sendOtp, verifyOtp } from '@/lib/api';

const PHONE_KEY = 'tw-login-phone';
const SESSION_KEY = 'tw-session';
const COUNTRIES = [
  ['🇮🇳', 'India', '+91'],
  ['🇺🇸', 'United States', '+1'],
  ['🇬🇧', 'United Kingdom', '+44'],
  ['🇦🇪', 'United Arab Emirates', '+971'],
];

function Banner() {
  return (
    <div className="tw-authcard__banner">
      <Image src="/images/categories/sports.webp" alt="" width={200} height={250} />
      <Image src="/images/categories/concerts.webp" alt="" width={200} height={250} />
      <Image src="/images/categories/movies.webp" alt="" width={200} height={250} />
      <Image className="tw-authcard__logo" src="/images/brand/logo-dark.png" alt="Ticketwale" width={110} height={37} />
    </div>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [cc, setCc] = useState(0);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone)) return setError('Enter a valid 10-digit mobile number.');
    setError('');
    setBusy(true);
    try {
      await sendOtp(`${COUNTRIES[cc][2]}${phone}`);
      sessionStorage.setItem(PHONE_KEY, JSON.stringify({ code: COUNTRIES[cc][2], phone }));
      router.push('/verify-otp');
    } catch (err) {
      setError(err.message || 'Could not send the OTP. Please try again.');
      setBusy(false);
    }
  };

  return (
    <form className="tw-authcard" onSubmit={submit} noValidate>
      <Banner />
      <div className="tw-authcard__body">
        <h1>Welcome to Ticketwale</h1>
        <p>Enter your mobile number to continue.</p>
        <div className={`tw-phone${error ? ' is-invalid' : ''}`}>
          <div className="tw-phone__cc">
            <label htmlFor="cc" className="visually-hidden">Country</label>
            <select id="cc" value={cc} onChange={(e) => setCc(Number(e.target.value))}>
              {COUNTRIES.map(([flag, name, code], i) => <option key={name} value={i}>{flag} {name} ({code})</option>)}
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
          <label htmlFor="mobile" className="visually-hidden">Mobile number</label>
          <input id="mobile" inputMode="numeric" autoComplete="tel-national" maxLength={10} placeholder="Mobile number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} aria-invalid={!!error} aria-describedby={error ? 'phone-err' : undefined} />
        </div>
        {error && <span id="phone-err" className="tw-field__error" role="alert">{error}</span>}
        <button type="submit" className="tw-btn tw-btn--lg tw-btn--block tw-authcard__cta" disabled={busy}>{busy ? 'Sending…' : 'Continue'}</button>
        <small>By continuing, you agree to our <Link href="/terms-of-service">Terms of Service</Link> and <Link href="/privacy-policy">Privacy Policy</Link></small>
      </div>
    </form>
  );
}

export function OtpForm() {
  const router = useRouter();
  const [info, setInfo] = useState(null);
  const [digits, setDigits] = useState(Array(6).fill(''));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [left, setLeft] = useState(30);
  const refs = useRef([]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PHONE_KEY);
      if (!raw) return router.replace('/login');
      setInfo(JSON.parse(raw));
    } catch {
      router.replace('/login');
    }
  }, [router]);

  useEffect(() => {
    if (info) refs.current[0]?.focus();
  }, [info]);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const put = (i, val) => {
    const d = val.replace(/\D/g, '');
    if (!d) return;
    setDigits((cur) => {
      const next = [...cur];
      d.slice(0, 6 - i).split('').forEach((ch, k) => (next[i + k] = ch));
      return next;
    });
    refs.current[Math.min(5, i + d.length)]?.focus();
  };

  const key = (i, e) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      setDigits((cur) => cur.map((c, k) => (k === i ? '' : c)));
      if (!digits[i] && i > 0) refs.current[i - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === 'ArrowRight' && i < 5) refs.current[i + 1]?.focus();
  };

  const submit = async (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) return setError('Enter the 6-digit code we sent you.');
    setError('');
    setBusy(true);
    try {
      await verifyOtp(`${info.code}${info.phone}`, code);
      localStorage.setItem(SESSION_KEY, '1');
      sessionStorage.removeItem(PHONE_KEY);
      router.push('/');
    } catch (err) {
      setError(err.message || 'That code did not work. Please try again.');
      setBusy(false);
    }
  };

  const resend = async () => {
    await sendOtp(`${info.code}${info.phone}`);
    setDigits(Array(6).fill(''));
    setLeft(30);
    refs.current[0]?.focus();
  };

  if (!info) return null;
  const shown = `${info.code} ${info.phone.slice(0, 5)} ${info.phone.slice(5)}`;

  return (
    <form className="tw-authcard tw-authcard--otp" onSubmit={submit} noValidate>
      <Banner />
      <div className="tw-authcard__body">
        <h1>Enter OTP</h1>
        <p>We have sent a verification code to <b>{shown}</b> <Link href="/login" className="tw-authcard__edit" aria-label="Change mobile number"><Pencil size={12} aria-hidden="true" /></Link></p>
        <div className="tw-otp" role="group" aria-label="One-time password">
          {digits.map((d, i) => (
            <input key={i} ref={(el) => (refs.current[i] = el)} value={d} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} maxLength={6} aria-label={`Digit ${i + 1}`} aria-invalid={!!error} onChange={(e) => put(i, e.target.value)} onKeyDown={(e) => key(i, e)} onFocus={(e) => e.target.select()} />
          ))}
        </div>
        {error && <span className="tw-field__error" role="alert">{error}</span>}
        <p className="tw-otp__resend">
          Didn’t receive an OTP?{' '}
          {left > 0 ? <span>Request again in {left}s</span> : <button type="button" onClick={resend}>Request again</button>}
        </p>
        <button type="submit" className="tw-btn tw-btn--lg tw-btn--block tw-authcard__cta" disabled={busy}>{busy ? 'Verifying…' : 'Continue'}</button>
      </div>
    </form>
  );
}
