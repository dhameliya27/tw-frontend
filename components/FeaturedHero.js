'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-react';
import { inrWhole } from '@/lib/format';

export default function FeaturedHero({ slides }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(t);
  }, [paused, n]);

  const s = slides[i];

  return (
    <section className="tw-hero" aria-roledescription="carousel" aria-label="Featured events" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {slides.map((sl, idx) => (
        <div key={idx} className={`tw-hero__slide${idx === i ? ' is-active' : ''}`} aria-hidden={idx !== i}>
          <Image className="tw-hero__img" src={sl.image} alt={sl.alt} fill priority={idx === 0} sizes="100vw" />
        </div>
      ))}
      <div className="tw-hero__shade" aria-hidden="true" />
      <div className="tw-hero__content">
        <div className="tw-container" style={{ position: 'relative' }}>
          <div className="tw-hero__tags">
            {s.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
          <h1 className="tw-hero__title">{s.title}</h1>
          <div className="tw-hero__meta">
            <span><img src="/images/icons/location-two.svg" alt="locationtwo" width="18" height="18" /> {s.venue}</span>
            <i className="tw-hero__dot" aria-hidden="true" />
            <span><img src="/images/icons/date.svg" alt="date" width="18" height="18" /> {s.when}</span>
          </div>
          <div className="tw-hero__controls">
            <button type="button" className="tw-hero__arrow" aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)}><ChevronLeft size={14} /></button>
            <div className="tw-hero__dots">
              {slides.map((_, idx) => (
                <button key={idx} type="button" className={idx === i ? 'is-active' : ''} aria-label={`Go to slide ${idx + 1}`} aria-current={idx === i} onClick={() => setI(idx)} />
              ))}
            </div>
            <button type="button" className="tw-hero__arrow" aria-label="Next slide" onClick={() => setI((i + 1) % n)}><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      <aside className="tw-ticket-price" aria-label="Pricing">
        <div className="tw-ticket-price__top">
          <span className="tw-ticket-price__label">Starting at</span>
          <div className="tw-ticket-price__row">
            <span className="tw-ticket-price__amount">{inrWhole(s.price)}<small>/ person</small></span>
            {/* <span className="tw-ticket-price__rating">
              <b>{s.rating}</b> <Star size={10} aria-hidden="true" />
              <br />({s.reviews} verified reviews)
            </span> */}
          </div>
        </div>
        <div className="tw-ticket-price__tear" aria-hidden="true" />
        <div className="tw-ticket-price__actions">
          <Link href={`/book/${s.slug}`} className="tw-btn tw-btn--lg">Book Tickets <ArrowRight size={12} aria-hidden="true" /></Link>
          <Link href={`/events/${s.slug}`} className="tw-btn tw-btn--lg tw-btn--ghost">View Details</Link>
        </div>
      </aside>
    </section>
  );
}
