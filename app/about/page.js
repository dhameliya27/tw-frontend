import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Compass, Heart, Megaphone, PartyPopper, Pencil, ShieldCheck, Ticket, Users, Zap, MapPin, CalendarCheck, Shapes } from 'lucide-react';

export const metadata = { title: 'More Moments – About Ticketwale' };

const WHY = [
  [MapPin, 'Discover What’s Nearby', 'Find exciting events, activities and places to explore around your city.'],
  [CalendarCheck, 'Plans Made Simple', 'Explore event details, check available options and get your tickets in a few easy steps.'],
  [Shapes, 'Follow Your Interests', 'Find events and experiences that match your interests, mood and plans.'],
];

const DIFF = [
  ['discovery', 'Discovery in One Place', 'Explore events, movies, sports and experiences without jumping between multiple platforms to find your next plan.', 'is-tall'],
  ['organizers', 'A Platform for Organizers', 'Give event organizers a place to showcase their events and help more people discover what they create.', 'is-wide'],
  ['experiences', 'Experiences That Bring Us Together', 'From live entertainment to new activities, make it easier to find something exciting to enjoy with others.', 'is-wide'],
  ['booking', 'Simple Booking Experience', 'Find the details you need, explore available options and book your tickets through a straightforward journey.', 'is-tall'],
];

const STEPS = [
  [Pencil, 'Create Your Event', 'Share your event details, venue, dates and everything attendees need to know.'],
  [Ticket, 'Set Up Ticketing', 'Configure the available ticket options and booking details for your event.'],
  [Megaphone, 'Reach Your Audience', 'Help more people discover your event and explore booking options.'],
];

const PRINCIPLES = [
  [Zap, 'Speed & Simplicity', 'Make discovering experiences and navigating booking options straightforward.'],
  [ShieldCheck, 'Trust & Clarity', 'Help people make informed choices with clear event and booking information.'],
  [PartyPopper, 'Passion for Experiences', 'Celebrate the events, activities and live moments that bring people together.'],
  [Compass, 'Local Discovery', 'Help people find experiences in their city and discover something beyond their routine.'],
];

const STATS = [
  ['Cities to explore', '12+', 'Discover more, closer to you.', 'Explore events, movies, sports and experiences across the cities Ticketwale serves.', 'stat-cities'],
  ['Events listed', '50K+', 'Something for every kind of day.', 'From live performances to activities worth trying, find something that fits your plans.', 'stat-events'],
  ['Organizers', '5K+', 'Every great event starts with an idea.', 'Give your events a place to be discovered and help more people find what you create.', 'stat-organizers'],
];

export default function AboutPage() {
  return (
    <>
      <section className="tw-about-hero">
        <Image src="/images/hero/more-moments.webp" alt="" fill priority sizes="100vw" />
        <div className="tw-about-hero__in tw-container">
          <h1>More<br />Moments</h1>
          <p>Discovered by you. Experienced together.</p>
          <div className="tw-about-hero__pills">
            <div><Compass aria-hidden="true" />Endless Experiences</div>
            <div><Users aria-hidden="true" />Made for Everyone</div>
            <div><Heart aria-hidden="true" />Moments Worth Sharing</div>
          </div>
          <Link href="/" className="tw-btn">Discover Ticketwale <ArrowUpRight size={12} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="tw-about-dark">
        <div className="tw-about-wrap tw-story" style={{ paddingTop: 48 }}>
          <span className="tw-eyebrow">Our story</span>
          <h2 className="tw-h2">Making every outing<br />worth remembering.</h2>
          <p style={{ marginTop: 24 }}>Some of life’s best moments happen when we step out — to watch a live performance, cheer for our favourite team, enjoy a movie or try something completely new.</p>
          <p>But finding the right experience isn’t always easy. What’s happening nearby? What should we explore? Where can we find the details and book our next outing?</p>
          <p>Ticketwale brings discovery and booking together, helping people explore events, movies, sports and experiences in one place. Because getting a ticket is only the beginning. The real magic is in the moments that follow.</p>
        </div>
      </section>
      <div className="tw-ticket-edge" aria-hidden="true" />

      <section className="tw-about-sec" id="why">
        <div className="tw-about-wrap">
          <span className="tw-eyebrow">Why Ticketwale?</span>
          <h2 className="tw-h2">Less scrolling.<br />More experiencing.</h2>
          <p className="tw-lede">Discover events, movies, sports and experiences worth stepping out for.</p>
          <div className="tw-why">
            {WHY.map(([Icon, t, d]) => (
              <div className="tw-why__card" key={t}>
                <i><Icon aria-hidden="true" /></i>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tw-about-sec">
        <div className="tw-about-wrap">
          <span className="tw-eyebrow">The Ticketwale difference</span>
          <h2 className="tw-h2">More than a place<br />to book tickets.</h2>
          <p className="tw-lede">We’re bringing discovery and booking together to help people find more reasons to step out and experience something new.</p>
          <div className="tw-diff">
            {[[DIFF[0], DIFF[2]], [DIFF[1], DIFF[3]]].map((col, ci) => (
              <div className="tw-diff__col" key={ci}>
                {col.map(([img, t, d, cls]) => (
                  <figure className={cls} key={t}>
                    <Image src={`/images/illustrations/${img}.webp`} alt="" width={800} height={cls === 'is-tall' ? 506 : 369} sizes="(max-width: 991px) 100vw, 420px" />
                    <figcaption><b>{t}</b><span>{d}</span></figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tw-about-dark" id="get-started">
        <div className="tw-about-wrap tw-start">
          <div>
            <span className="tw-eyebrow">Get started with Ticketwale</span>
            <h2 className="tw-h2">Your event. Your audience. A simpler way to get started.</h2>
            <p className="tw-start__p">Bring your event to Ticketwale and take the next step towards reaching people who want to discover it.</p>
            <div className="tw-start__actions">
              <Link href="/events" className="tw-btn">Become an Organizer <ArrowUpRight size={12} aria-hidden="true" /></Link>
              <Link href="#why" className="tw-start__link">Learn How It Works</Link>
            </div>
          </div>
          <div className="tw-steps">
            {STEPS.map(([Icon, t, d]) => (
              <div className="tw-step" key={t}><Icon aria-hidden="true" /><b>{t}</b><span>{d}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="tw-about-sec">
        <div className="tw-about-wrap">
          <span className="tw-eyebrow">What we stand for</span>
          <h2 className="tw-h2">The principles behind<br />every experience.</h2>
          <p className="tw-lede">There’s always something new waiting beyond your usual routine.</p>
          <div className="tw-principles">
            {PRINCIPLES.map(([Icon, t, d]) => (
              <div className="tw-principle" key={t}><i><Icon aria-hidden="true" /></i><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="tw-about-sec">
        <div className="tw-about-wrap">
          <span className="tw-eyebrow">Out there, waiting for you</span>
          <h2 className="tw-h2">Your city is full of stories<br />you haven’t lived yet.</h2>
          <p className="tw-lede">The little discoveries. The unexpected plans. The nights you’ll talk about long after they’re over.</p>
          <div className="tw-glance">
            <small>Ticketwale at a glance</small>
            <div className="tw-glance__grid">
              {STATS.map(([label, n, h, d, img]) => (
                <div className="tw-stat" key={label}>
                  <div className="tw-stat__txt">
                    <strong>{n}</strong>
                    <small>{label}</small>
                    <b style={{ marginTop: 10 }}>{h}</b>
                    <span>{d}</span>
                  </div>
                  <Image src={`/images/illustrations/${img}.webp`} alt="" width={420} height={380} sizes="(max-width: 991px) 100vw, 260px" />
                </div>
              ))}
            </div>
          </div>
          <div className="tw-ready">
            <span className="tw-eyebrow">Your next moment starts here</span>
            <h2 className="tw-h2">Ready to make your<br />next plan unforgettable?</h2>
            <p>Discover exciting events, find your next favourite experience, and make more moments matter.</p>
            <div className="tw-ready__actions">
              <Link href="/" className="tw-btn tw-btn--white">Explore Ticketwale <ArrowUpRight size={12} aria-hidden="true" /></Link>
              <Link href="/about#get-started" className="tw-btn tw-btn--outline">List Your Event <ArrowUpRight size={12} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
