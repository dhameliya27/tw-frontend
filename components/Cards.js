import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ChevronRight } from 'lucide-react';
import FavButton from './FavButton';

const EMOJI = { Cricket: '🏏', Football: '⚽', Badminton: '🏸', Pickleball: '🏓' };

export function DateBadge({ weekday, day, month }) {
  return (
    <div className="tw-date" aria-label={`${weekday} ${day} ${month}`}>
      <span className="tw-date__wd">{weekday}</span>
      <span className="tw-date__d">{day}</span>
      <span className="tw-date__m">{month}</span>
    </div>
  );
}

export function OrganizerTag({ name }) {
  return (
    <span className="tw-card__organizer">
      <Image src="/images/organizers/emiep.webp" alt="" width={14} height={14} />
      By {name} <ChevronRight size={10} aria-hidden="true" />
    </span>
  );
}

/** Wide event card: image, organizer, title, venue, then a dashed ticket stub with CTA + date. */
export function EventCard({ event, href = `/events/${event.slug}`, bookHref }) {
  return (
    <article className="tw-card">
      <div className="tw-card__media tw-card__media--wide">
        <Image src={event.poster} alt={`${event.title} poster`} width={640} height={360} sizes="(max-width: 767px) 90vw, 33vw" />
        <FavButton className="tw-card__fav" label={event.title} />
      </div>
      <div className="tw-card__body">
        <OrganizerTag name={event.organizer} />
        <h3 className="tw-card__title"><Link href={href}>{event.title}</Link></h3>
        <p className="tw-card__meta"><img src="/images/icons/location.svg" alt="location" width="15" height="15" /> {event.venue}</p>
      </div>
      <div className="tw-card__part">
        <Link href={bookHref || `/book/${event.slug}`} className="tw-btn">Book Tickets</Link>
        <DateBadge weekday={event.weekday} day={event.day} month={event.month} />
      </div>
    </article>
  );
}

export function VenueCard({ venue }) {
  return (
    <article className="tw-card">
      <div className="tw-card__media tw-card__media--wide">
        <Image src={venue.image} alt={`${venue.name} turf`} width={640} height={360} sizes="(max-width: 767px) 90vw, 25vw" />
        <FavButton className="tw-card__fav" label={venue.name} />
      </div>
      <div className="tw-card__body">
        <h3 className="tw-card__title" style={{ fontSize: '1.3125rem' }}>{venue.name}</h3>
        <p className="tw-card__meta"><img src="/images/icons/location.svg" alt="location" width="15" height="15" /> {venue.location}</p>
      </div>
      <div className="tw-card__part">
        <div className="tw-card__sports">
          {venue.sports.map((s) => (
            <span key={s}><span aria-hidden="true">{EMOJI[s]}</span> {s}</span>
          ))}
        </div>
      </div>
      <div className="tw-card__part">
        <Link href={`/book/the-grand-musical-night`} className="tw-btn">Book Now</Link>
      </div>
    </article>
  );
}

export function MovieCard({ movie }) {
  return (
    <article className="tw-card">
      <div className="tw-card__media tw-card__media--poster">
        <span className="tw-card__badge" aria-hidden="true">NEW</span>
        <Image src={movie.poster} alt={`${movie.title} poster`} width={460} height={575} sizes="(max-width: 767px) 90vw, 33vw" />
        <FavButton className="tw-card__fav" label={movie.title} />
      </div>
      <div className="tw-card__body">
        <h3 className="tw-card__title" style={{ fontSize: '1.375rem' }}>{movie.title}</h3>
        <p className="tw-card__tags"><span>{movie.language}</span><span>{movie.genre}</span></p>
      </div>
      <div className="tw-card__part">
        <Link href="/book/the-grand-musical-night" className="tw-btn">Book Tickets</Link>
        <span className="tw-card__age">{movie.rating}</span>
      </div>
    </article>
  );
}

export function SportCard({ item }) {
  return (
    <article className="tw-card">
      <div className="tw-card__media tw-card__media--wide">
        <Image src={item.image} alt={`${item.name} turf`} width={640} height={360} sizes="(max-width: 767px) 90vw, 33vw" />
        <FavButton className="tw-card__fav" label={item.name} />
      </div>
      <div className="tw-card__body">
        <h3 className="tw-card__title" style={{ fontSize: '1.3125rem' }}>{item.name}</h3>
        <p className="tw-card__meta"><img src="/images/icons/location.svg" alt="location" width="15" height="15" /> {item.location}</p>
      </div>
      <div className="tw-card__part">
        <div className="tw-card__sports">
          {item.sports.map((s) => (
            <span key={s}><span aria-hidden="true">{EMOJI[s]}</span> {s}</span>
          ))}
        </div>
      </div>
      <div className="tw-card__part">
        <Link href={`/sports/${item.slug}`} className="tw-btn">Book Now</Link>
      </div>
    </article>
  );
}

export function ExperienceCard({ item }) {
  return (
    <article className="tw-card">
      <div className="tw-card__media tw-card__media--wide">
        <Image src={item.image} alt={`${item.title} session`} width={640} height={360} sizes="(max-width: 767px) 90vw, 33vw" />
        <FavButton className="tw-card__fav" label={item.title} />
      </div>
      <div className="tw-card__body">
        <p className="tw-card__tags">{item.tags.map((t) => <span key={t}>{t}</span>)}</p>
        <h3 className="tw-card__title" style={{ fontSize: '1.3125rem' }}>{item.title}</h3>
        <p className="tw-card__meta"><img src="/images/icons/location.svg" alt="location" width="15" height="15" /> {item.venue}</p>
      </div>
      <div className="tw-card__part">
        <Link href="/book/the-grand-musical-night" className="tw-btn">Book Tickets</Link>
      </div>
    </article>
  );
}
