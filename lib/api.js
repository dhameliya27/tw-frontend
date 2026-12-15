import * as mock from '@/data/mock';

/**
 * Integration layer. Every data read/write in the UI goes through here.
 * Set NEXT_PUBLIC_API_BASE_URL to call a real backend; otherwise mock data is used.
 */
const BASE = process.env.NEXT_PUBLIC_API_BASE_URL || '';

const wait = (ms = 450) => new Promise((r) => setTimeout(r, ms));

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export async function searchCities(query = '') {
  if (BASE) return request(`/cities?q=${encodeURIComponent(query)}`);
  const q = query.trim().toLowerCase();
  return mock.CITIES.filter((c) => `${c.name} ${c.state}`.toLowerCase().includes(q));
}

export async function submitPayment(payload) {
  if (BASE) return request('/payments', { method: 'POST', body: JSON.stringify(payload) });
  await wait(900);
  return { ok: true, bookingId: `TW${Date.now().toString().slice(-8)}` };
}

export async function applyPromo(code) {
  if (BASE) return request('/promo', { method: 'POST', body: JSON.stringify({ code }) });
  await wait(400);
  const hit = mock.OFFERS.find((o) => o.code === code.trim().toUpperCase());
  if (!hit) throw new Error('This promo code is not valid.');
  return hit;
}

/* ---- Sign in with mobile number + OTP (mock: any 6-digit code is accepted) ---- */
export async function sendOtp(phone) {
  if (BASE) return request('/auth/otp', { method: 'POST', body: JSON.stringify({ phone }) });
  await wait(500);
  return { ok: true };
}

export async function verifyOtp(phone, code) {
  if (BASE) return request('/auth/verify', { method: 'POST', body: JSON.stringify({ phone, code }) });
  await wait(600);
  if (!/^\d{6}$/.test(code)) throw new Error('Enter the 6-digit code we sent you.');
  return { ok: true };
}
