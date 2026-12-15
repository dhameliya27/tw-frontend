'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { EventCard, ExperienceCard, MovieCard, SportCard } from './Cards';

const CARDS = {
  event: (item) => <EventCard event={item} />,
  movie: (item) => <MovieCard movie={item} />,
  sport: (item) => <SportCard item={item} />,
  experience: (item) => <ExperienceCard item={item} />,
};

const FIELD = { category: 'category', language: 'langKey', genre: 'genreKey', format: 'format', date: 'when', price: 'price' };

function isAll(opt) {
  return /^(All |Any )/.test(opt);
}

function priceMatch(opt, price) {
  if (opt.startsWith('Under')) return price < 500;
  if (opt.startsWith('₹500')) return price >= 500 && price <= 1000;
  if (opt.startsWith('₹1,000')) return price > 1000;
  return true;
}

function matches(item, filters, state, query) {
  const q = query.trim().toLowerCase();
  if (q) {
    const hay = [item.title, item.name, item.venue, item.location, item.category, item.organizer].filter(Boolean).join(' ').toLowerCase();
    if (!hay.includes(q)) return false;
  }
  for (const f of filters) {
    const key = f.linked || f.key;
    const val = state[key];
    if (f.multi || !val || isAll(val)) continue;
    if (key === 'price') {
      if (typeof item.price === 'number' && !priceMatch(val, item.price)) return false;
      continue;
    }
    if (key === 'date') {
      if (item.when && val !== 'This week' && item.when !== val) return false;
      continue;
    }
    const field = FIELD[key];
    if (field && item[field] !== undefined && item[field] !== val) return false;
  }
  return true;
}

export default function ListingPage({ kind, tint, title, subtitle, sideTitle, sideSub, searchPlaceholder, filters, items, splitAt, nextTitle, nextSub, noun = 'results' }) {
  const params = useSearchParams();
  const searchRef = useRef(null);
  const initial = useMemo(() => {
    const s = {};
    filters.forEach((f) => {
      if (f.linked) return;
      s[f.key] = f.multi ? [] : f.options[0];
    });
    const cat = params.get('category');
    if (cat && filters.find((f) => f.key === 'category')?.options.includes(cat)) s.category = cat;
    return s;
  }, [filters, params]);

  const [state, setState] = useState(initial);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => setState(initial), [initial]);
  useEffect(() => {
    if (params.get('focus') === 'search') searchRef.current?.focus();
  }, [params]);

  const choose = (f, opt) => {
    const key = f.linked || f.key;
    setState((s) => {
      if (f.multi) {
        const cur = s[key] || [];
        return { ...s, [key]: cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt] };
      }
      return { ...s, [key]: opt };
    });
  };

  const filtered = useMemo(() => items.filter((it) => matches(it, filters, state, query)), [items, filters, state, query]);
  const reset = () => {
    setState(initial);
    setQuery('');
  };

  const render = CARDS[kind];
  const first = splitAt ? filtered.slice(0, splitAt) : filtered;
  const rest = splitAt ? filtered.slice(splitAt) : [];

  return (
    <>
      <div className="tw-page-hero" style={{ '--tint': `var(--tw-tint-${tint})`, '--tint-end': `var(--tw-tint-${tint}-end)` }}>
        <div className="tw-container">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="tw-container tw-listing">
        <aside className="tw-filters" aria-label="Filters">
          <h2 className="tw-filters__title">{sideTitle}</h2>
          <p className="tw-filters__sub">{sideSub}</p>
          <div className="tw-search tw-search--rect" style={{ marginBottom: 6 }}>
            <img src="/images/icons/search.svg" alt="search" width="15" height="15" />
            <input ref={searchRef} type="search" placeholder={searchPlaceholder} aria-label={searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} style={{ borderRadius: 999 }} />
          </div>
          <button type="button" className="tw-btn tw-btn--ghost tw-filters-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <SlidersHorizontal size={13} aria-hidden="true" /> Filters
          </button>
          <div className={`tw-filters__panel${open ? ' is-open' : ''}`}>
            {filters.map((f) => {
              const key = f.linked || f.key;
              const cur = state[key];
              return (
                <div className="tw-filter-group" role="group" aria-label={f.title} key={f.key}>
                  <h3>{f.title}</h3>
                  <div className="tw-chip-row">
                    {f.options.map((opt) => {
                      const active = f.multi ? (cur || []).includes(opt) : cur === opt;
                      return (
                        <button key={opt} type="button" className={`tw-chip${active ? ' is-active' : ''}`} aria-pressed={active} onClick={() => choose(f, opt)}>{opt}</button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        <div>
          <p className="visually-hidden" role="status" aria-live="polite">{filtered.length} {noun} found</p>
          {filtered.length === 0 ? (
            <div className="tw-no-results">
              <p style={{ margin: 0, fontWeight: 600, color: 'var(--tw-text)' }}>No {noun} match your filters</p>
              <p style={{ margin: '4px 0 0', fontSize: '0.75rem' }}>Try a different search or clear the filters.</p>
              <button type="button" className="tw-btn" onClick={reset}>Clear filters</button>
            </div>
          ) : (
            <div className="tw-results">
              {first.map((it) => <div key={it.id}>{render(it)}</div>)}
            </div>
          )}

          <div className="tw-secure" style={{ marginTop: 24 }}>
            <ShieldCheck aria-hidden="true" />
            <div><b>Secure booking</b><span>Clear pricing and booking confirmation</span></div>
          </div>

          {rest.length > 0 && (
            <section className="tw-next" aria-labelledby="next">
              <h2 id="next">{nextTitle}</h2>
              <p className="tw-section__sub" style={{ marginBottom: 20 }}>{nextSub}</p>
              <div className="tw-results">
                {rest.map((it) => <div key={it.id}>{render(it)}</div>)}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
