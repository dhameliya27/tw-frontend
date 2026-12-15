import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CalendarCheck, CalendarDays, CalendarX, Clock, Headset, ListChecks, MapPin, CornerUpRight, ShieldCheck, Star } from 'lucide-react';
import { ReadMore, ShareActions } from '@/components/EventDetailParts';
import TicketPurchaseCard from '@/components/TicketPurchaseCard';
import { EVENTS, THINGS_TO_KNOW } from '@/data/mock';
import { inrWhole } from '@/lib/format';

const ICONS = { CalendarCheck, CalendarX, ListChecks, ShieldCheck, Headset, MapPin };

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = EVENTS.find((x) => x.slug === slug);
  return { title: e ? e.title : 'Event not found' };
}

export default async function EventDetail({ params }) {
  const { slug } = await params;
  const e = EVENTS.find((x) => x.slug === slug);
  if (!e) notFound();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.address)}`;

  return (
    <div className="tw-container">
      <div className="tw-gallery">
        <div className="tw-gallery__main"><Image src={e.banner} alt={`${e.title} banner`} width={1000} height={510} priority sizes="(max-width: 991px) 100vw, 66vw" /></div>
        <div className="tw-gallery__side"><Image src={e.thumb} alt={`${e.title} poster`} width={520} height={550} sizes="33vw" /></div>
      </div>

      <div className="tw-detail">
        <article>
          <div className="tw-detail__head">
            <div>
              <div className="tw-chip-row" style={{ gap: 6 }}>{e.tags.map((t) => <span className="tw-tag" key={t}>{t}</span>)}</div>
              <h1>{e.title}</h1>
              <div className="tw-rating"><Star aria-hidden="true" /> {e.rating} <span style={{ marginLeft: 8 }}>{e.reviews} reviews</span></div>
            </div>
            <ShareActions title={e.title} />
          </div>
          <ul className="tw-facts">
            <li><MapPin aria-hidden="true" /> Nilgiri, Mangal Nagar, Limbayat, Surat</li>
            <li><CalendarDays aria-hidden="true" /> {e.when}</li>
            <li><Clock aria-hidden="true" /> {e.duration}</li>
          </ul>

          <div className="tw-detail-block">
            <div className="tw-organizer">
              <Image src="/images/organizers/emiep.webp" alt="" width={76} height={76} />
              <div><small>Organized by</small><b>{e.organizer}</b></div>
            </div>
          </div>

          <div className="tw-detail-block">
            <h2>About this event</h2>
            <ReadMore paragraphs={e.description} />
          </div>

          <div className="tw-detail-block">
            <h2>Venue Location</h2>
            <div className="tw-venue">
              <div>
                <address><CornerUpRight aria-hidden="true" /> <span>{e.address}</span></address>
                <a className="tw-venue__link" href={mapsUrl} target="_blank" rel="noopener noreferrer">View on maps <ArrowUpRight size={11} aria-hidden="true" /></a>
              </div>
              <div className="tw-venue__map">
                <Image src="/images/misc/map.webp" alt={`Map showing ${e.venue}`} width={720} height={295} sizes="(max-width: 991px) 100vw, 40vw" />
                <span className="tw-venue__pin"><MapPin aria-hidden="true" /></span>
              </div>
            </div>
          </div>

          <div className="tw-detail-block">
            <h2>Things to know</h2>
            <div className="tw-know">
              {THINGS_TO_KNOW.map((t) => {
                const Icon = ICONS[t.icon];
                return (
                  <div key={t.title}>
                    <Icon aria-hidden="true" />
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </article>

        <aside className="tw-aside" aria-label="Booking">
          <TicketPurchaseCard eyebrow="Starting at" price={inrWhole(e.price)} unit="/ person" note="Inclusive of applicable fees, where confirmed" href={`/book/${e.slug}`} />
        </aside>
      </div>
      <div style={{ height: 24 }} />
    </div>
  );
}
