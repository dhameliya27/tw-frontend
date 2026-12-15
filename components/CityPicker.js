'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, LocateFixed, MapPin, Search } from 'lucide-react';
import { searchCities } from '@/lib/api';

const KEY = 'tw-city';
const DEFAULT_CITY = { name: 'Surat', state: 'Gujarat' };

export default function CityPicker() {
  const [open, setOpen] = useState(false);
  const [city, setCity] = useState(DEFAULT_CITY);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('');
  const wrap = useRef(null);
  const panelId = useId();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved?.name) setCity(saved);
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    let live = true;
    searchCities(query).then((r) => live && setResults(r));
    return () => {
      live = false;
    };
  }, [open, query]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (c) => {
    setCity(c);
    setOpen(false);
    setQuery('');
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch {}
  };

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setStatus('Location is not supported on this device. Please pick a city.');
      return;
    }
    setStatus('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      () => setStatus('Location found. Pick the nearest city below to continue.'),
      () => setStatus('We could not access your location. Please pick a city.'),
      { timeout: 8000 },
    );
  };

  return (
    <div className="tw-city" ref={wrap}>
      <button type="button" className="tw-city-btn" aria-expanded={open} aria-haspopup="dialog" aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
        <img src="/images/icons/location.svg" alt="location" width="18" height="18" />
        <span>{city.name}<span className="tw-city-btn__state">, {city.state}</span></span>
        <ChevronDown size={13} aria-hidden="true" />
      </button>

      {open && (
        <div className="tw-city__panel" id={panelId} role="dialog" aria-label="Select your city">
          <h2 className="tw-city__title">Select Your City</h2>
          <div className="tw-search">
            <img src="/images/icons/search.svg" alt="Search" width="18" height="18" />
            <input type="search" placeholder="Search by city name" aria-label="Search by city name" value={query} onChange={(e) => setQuery(e.target.value)} autoFocus />
          </div>
          {status && <p className="tw-field__hint" role="status" style={{ margin: '8px 4px 0' }}>{status}</p>}
          <ul className="tw-city__list">
            {!query && (
              <li>
                <button type="button" className="tw-city__item" onClick={locate}>
                  <span className="tw-city__avatar tw-city__avatar--locate"><LocateFixed size={15} aria-hidden="true" /></span>
                  <span>
                    <span className="tw-city__name">Current location</span>
                    <span className="tw-city__meta">Find what’s around you</span>
                  </span>
                </button>
              </li>
            )}
            {results.map((c) => (
              <li key={c.name}>
                <button type="button" className={`tw-city__item${c.name === city.name ? ' is-active' : ''}`} onClick={() => choose(c)}>
                  <span className="tw-city__avatar" aria-hidden="true">{c.name[0]}</span>
                  <span>
                    <span className="tw-city__name">{c.name}</span>
                    <span className="tw-city__meta">{c.state}</span>
                  </span>
                </button>
              </li>
            ))}
            {results.length === 0 && <li className="tw-empty">No cities match “{query}”.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
