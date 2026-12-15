'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CalendarDays, ChevronRight, MapPin, Users } from 'lucide-react';
import Carousel from './Carousel';
import FavButton from './FavButton';
import { EventCard, OrganizerTag, VenueCard } from './Cards';
import { DateBadge } from './Cards';
import { inrWhole } from '@/lib/format';
import { COMING_UP, COMING_UP_POSTER, COMING_UP_TABS, VENUES, VENUE_SPORTS } from '@/data/mock';
import { EXPERIENCE_FEATURES, EXPERIENCE_MINI } from '@/data/content';
import { ExperienceIcon } from './ExperienceIcons';

export function SectionHead({ title, sub, href }) {
  return (
    <div className="tw-section__head">
      <h2 className="tw-section__title">
        {href ? <Link href={href}>{title}</Link> : title}
        <ChevronRight size={14} aria-hidden="true" />
      </h2>
      <p className="tw-section__sub">{sub}</p>
    </div>
  );
}

export function TrendingItem({ item }) {
  return (
    <article className="tw-trend">
      <div className="tw-trend__poster">
        {/* {item.soldOut && <span className="tw-trend__soldout">SOLD OUT</span>} */}
        <Image src={item.poster} alt={item.alt} width={280} height={373} sizes="140px" />
      </div>
      <div className="tw-trend__body">
        <div className="tw-trend__top">
          <div>
            <span className="tw-trend__cat">{item.category}</span>
            <div style={{ marginTop: 8 }}><OrganizerTag name={item.organizer} /></div>
          </div>
          <DateBadge weekday={item.weekday} day={item.day} month={item.month} />
        </div>
        <h3 className="tw-trend__title"><Link href={`/events/${item.slug}`}>{item.title}</Link></h3>
        <p className="tw-card__meta"><MapPin aria-hidden="true" /> {item.venue}</p>
        <div className="tw-trend__foot">
          <div className="tw-trend__price">
            <small>Starting at</small>
            <b>{inrWhole(item.price)}</b><span>/ person</span>
          </div>
          <div className="tw-trend__actions">
            <Link href={`/book/${item.slug}`} className="tw-btn">Book Tickets</Link>
            <FavButton label={item.title} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function TrendingSection({ items }) {
  return (
    <section className="" aria-labelledby="trending">
      <div className="tw-panel">
        <div className='tw-container'>
          <div className="tw-section__head">
            <h2 className="tw-section__title" id="trending"><Link href="/events">Trending in Surat</Link><ChevronRight size={14} aria-hidden="true" /></h2>
            <p className="tw-section__sub">What people are checking out right now.</p>
          </div>
          <Carousel cols={2} label="Trending events">
            {items.map((it) => <TrendingItem key={it.id} item={it} />)}
          </Carousel>
        </div>
      </div>
    </section>
  );
}

export function VenuesSection() {
  const [sport, setSport] = useState('Football');
  const list = VENUES.filter((v) => v.sports.includes(sport));
  return (
    <section className="tw-container tw-section" aria-labelledby="venues">
      <div className="tw-section__head">
        <h2 className="tw-section__title" id="venues"><Link href="/sports">Sports Venues in Surat</Link><ChevronRight size={14} aria-hidden="true" /></h2>
        <p className="tw-section__sub">Find a turf, court or game near you.</p>
      </div>
      <div className="tw-chip-row" role="group" aria-label="Filter venues by sport" style={{ marginBottom: 20 }}>
        {VENUE_SPORTS.map((s) => (
          <button key={s} type="button" className={`tw-chip tw-chip--solid${s === sport ? ' is-active' : ''}`} aria-pressed={s === sport} onClick={() => setSport(s)}>{s}</button>
        ))}
      </div>
      {list.length ? (
        <div className="row g-3">
          {list.map((v) => (
            <div className="col-12 col-sm-6 col-lg-3" key={v.id}><VenueCard venue={v} /></div>
          ))}
        </div>
      ) : (
        <div className="tw-no-results">
          <p style={{ margin: 0 }}>No {sport.toLowerCase()} venues are listed in Surat yet.</p>
          <button type="button" className="tw-btn tw-btn--ghost" onClick={() => setSport('Football')}>Show football venues</button>
        </div>
      )}
    </section>
  );
}

export function HotThisWeek({ items }) {
  return (
    <section className="tw-pattern" aria-labelledby="hot">
      <div className="tw-container">
        <div className="tw-section__head">
          <h2 className="tw-section__title" id="hot"><Link href="/events">What’s hot this week</Link><ChevronRight size={14} aria-hidden="true" /></h2>
          <p className="tw-section__sub">Popular events, fresh drops and plans worth booking.</p>
        </div>
        <Carousel cols={3} label="Hot events this week">
          {items.map((e) => <EventCard key={e.id} event={e} />)}
        </Carousel>
      </div>
    </section>
  );
}

export function ComingUp() {
  const [tab, setTab] = useState(COMING_UP_TABS[0]);
  const [page, setPage] = useState(0);
  const list = COMING_UP[tab];
  const pages = Math.max(1, list.length);
  const current = Math.min(page, pages - 1);
  const pick = (t) => {
    setTab(t);
    setPage(0);
  };
  return (
    <section className="tw-container tw-section" aria-labelledby="coming">
      <div className="tw-coming">
        <div>
          <div className="tw-section__head" style={{ marginBottom: 12 }}>
            <h2 className="tw-section__title" id="coming"><Link href="/events">Coming up in Surat</Link><ChevronRight size={14} aria-hidden="true" /></h2>
            <p className="tw-section__sub">Your next few plans, sorted.</p>
          </div>
          <div className="tw-chip-row" role="tablist" aria-label="When">
            {COMING_UP_TABS.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={t === tab} className={`tw-chip tw-chip--solid${t === tab ? ' is-active' : ''}`} onClick={() => pick(t)}>{t}</button>
            ))}
          </div>
          <div className="tw-coming__list" role="tabpanel">
            {list.map((c, idx) => {
              const active = idx === current;
              return (
                <article className={`tw-coming__item${active ? ' is-first' : ''}`} key={c.id} onMouseEnter={() => setPage(idx)}>
                  <div className="tw-coming__info">
                    <OrganizerTag name={c.organizer} />
                    <h3><Link href="/events/the-grand-musical-night">{c.title}</Link></h3>
                    <p className="tw-card__meta"><MapPin aria-hidden="true" /> {c.venue}</p>
                    <p className="tw-card__meta" style={{ marginTop: 6 }}><CalendarDays aria-hidden="true" /> {c.when}</p>
                  </div>
                  {active && (
                    <div className="tw-trend__actions">
                      <Link href="/book/the-grand-musical-night" className="tw-btn">Book Tickets</Link>
                      <FavButton label={c.title} />
                    </div>
                  )}
                  {active && <span className="tw-coming__progress" aria-hidden="true" />}
                </article>
              );
            })}
          </div>
          <div className="tw-coming__nav">
            <button type="button" className="tw-icon-btn" aria-label="Previous plan" onClick={() => setPage((p) => (p - 1 + pages) % pages)}><ArrowLeft size={14} /></button>
            <div className="tw-carousel__dots" aria-hidden="true">
              {list.map((c, i) => <i key={c.id} className={i === current ? 'is-active' : ''} />)}
            </div>
            <button type="button" className="tw-icon-btn" aria-label="Next plan" onClick={() => setPage((p) => (p + 1) % pages)}><ArrowRight size={14} /></button>
          </div>
        </div>
        <div className="tw-coming__poster">
          <img src={COMING_UP_POSTER} alt="Shubh Arambh disco dandiya festival poster" />
        </div>
      </div>
    </section>
  );
}

/** "Find your next experience": two feature tiles and four category shortcuts. */
export function ExperienceSection() {
  return (
    <section className="tw-container tw-section" style={{ paddingTop: 48 }} aria-labelledby="explore">
      <div className="tw-section__head">
        <h2 className="tw-section__title" id="explore">Find your next experience</h2>
        <p className="tw-section__sub">From live events to your next game, discover experiences worth going out for.</p>
      </div>
      <div className="tw-xp">
        {EXPERIENCE_FEATURES.map((f) => (
          <Link key={f.key} href={f.href} className={`tw-xp__feature tw-xp__feature--${f.key}`}>
            {f.image && <Image src={f.image} alt="" width={600} height={750} sizes="(max-width:767px) 100vw, 600px" className="tw-xp__bg" />}
            {/* <ExperienceIcon name={`hero-${f.key}`} className="tw-xp__art" /> */}
            <span className="tw-xp__text">
              <b>{f.title}</b>
              <em>{f.accent}</em>
            </span>
            <span className="tw-xp__cta">{f.cta} <ArrowRight aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
      <div className="tw-xp__mini">
        {EXPERIENCE_MINI.map((m) => (
          <Link key={m.key} href={m.href} className={`tw-xp__chip tw-xp__chip--${m.key}`}>
            <span>{m.label}</span>
            <ExperienceIcon name={m.key} className="tw-xp__icon" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ArtistTile({ a }) {
  return (
    <Link href="/events" className="tw-artist" style={{ '--tone': a.tone }}>
      <Image src={a.image} alt="" width={320} height={346} sizes="(max-width:767px) 60vw, 20vw" />
      <div className="tw-artist__text">
        <b>{a.name}</b>
        <small>{a.genre}</small>
        <span><Users size={9} aria-hidden="true" /> {a.followers} followers</span>
      </div>
    </Link>
  );
}

export function OrganizerTile({ o }) {
  return (
    <Link href="/events" className="tw-org">
      <img src={o.image} alt="" ></img>
      <div className="tw-org__text">
        <small>Events by</small>
        <b>{o.name} <ArrowRight size={11} aria-hidden="true" /></b>
        <span>{o.count} Live &amp; Upcoming events</span>
      </div>
    </Link>
  );
}
