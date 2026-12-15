# Ticketwale

Next.js 15 (App Router) · React (JSX) · Bootstrap 5 · custom CSS with CSS variables · light/dark theme.
Built from the `Ticket.pdf` design export.

## Run locally
```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

## Production
```bash
npm run build
npm start
```

## Environment variables
| Name | Purpose |
|------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of your API. Leave empty to use the mock data in `data/mock.js`. |

## Structure
```
app/
  layout.js              root layout, fonts, pre-paint theme script
  (site)/                header + footer pages: home, events, movies, sports, experiences, events/[slug]
  (booking)/book/[slug]  date/time/tickets, and /checkout (contact, billing, payment modal)
  about/                 "More Moments" page (minimal header)
  (info)/                contact-us, faq, blog, blog/[slug], privacy-policy, terms-of-service, refund-policy (sidebar layout)
  (auth)/                login, verify-otp (full-screen card over the hero artwork)
components/              header, footer, cards, carousel, listing, booking, payment modal
data/mock.js             all mock content
data/content.js          FAQ, blog, policy text, contact topics, "Find your next experience" tiles
lib/api.js               the only place data/payment calls go (swap for a real backend)
lib/format.js            currency + billing maths
styles/tokens.css        design tokens (light + dark)
styles/*.css             base, components, pages, responsive
public/images/           assets extracted from the PDF
```

## Theme
`data-theme` on `<html>` drives all colours via CSS variables in `styles/tokens.css`.
An inline script in `app/layout.js` applies the saved choice (`localStorage` key `tw-theme`)
or the system preference before first paint.

## Notes
- Sign in: `Sign in` opens `/login` → `/verify-otp`. It is a mock (any 6-digit code is accepted; `sendOtp`/`verifyOtp` in `lib/api.js`). Replace with your auth provider.
- Policy, FAQ and blog copy in `data/content.js` is placeholder text and should be reviewed by your legal/content team before launch.
- Payments are simulated in `lib/api.js` (`submitPayment`). Promo codes: `UPI15`, `FIRST100`.
- Only one event (`the-grand-musical-night`) exists in the mock data; other slugs 404.
- Fonts are self-hosted through Fontsource, so builds work offline.
