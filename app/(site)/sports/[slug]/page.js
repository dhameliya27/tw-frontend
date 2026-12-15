import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Banknote, Clock, CornerUpRight, Flag, GraduationCap, MapPin, Star } from 'lucide-react';
import { ReadMore, ShareActions } from '@/components/EventDetailParts';
import TicketPurchaseCard from '@/components/TicketPurchaseCard';
import { SPORT_VENUES } from '@/data/mock';
import { inrWhole } from '@/lib/format';

const ICONS = { Flag, GraduationCap, Clock, Banknote };

export function generateStaticParams() {
  return SPORT_VENUES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const v = SPORT_VENUES.find((x) => x.slug === slug);
  return { title: v ? v.title : 'Sport not found' };
}

export default async function SportDetail({ params }) {
  const { slug } = await params;
  const v = SPORT_VENUES.find((x) => x.slug === slug);
  if (!v) notFound();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.address)}`;

  return (
    <div className="tw-container">
      <div className="tw-gallery">
        <div className="tw-gallery__main"><Image src={v.banner} alt={`${v.title} courts`} width={1000} height={510} priority sizes="(max-width: 991px) 100vw, 66vw" /></div>
        <div className="tw-gallery__side"><Image src={v.thumb} alt={`${v.title} court view`} width={520} height={550} sizes="33vw" /></div>
      </div>

      <div className="tw-detail">
        <article>
          <div className="tw-detail__head">
            <div>
              <div className="tw-chip-row" style={{ gap: 6 }}>{v.tags.map((t) => <span className="tw-tag" key={t}>{t}</span>)}</div>
              <h1>{v.title}</h1>
              <div className="tw-rating"><Star aria-hidden="true" /> {v.rating} <span style={{ marginLeft: 8 }}>{v.reviews} reviews</span></div>
            </div>
            <ShareActions title={v.title} />
          </div>
          <ul className="tw-facts">
            <li><MapPin aria-hidden="true" /> {v.area}</li>
            <li><Clock aria-hidden="true" /> {v.hours}</li>
          </ul>

          <div className="tw-detail-block">
            <h2>About {v.title}</h2>
            <ReadMore paragraphs={v.description} />
          </div>

          <div className="tw-detail-block">
            <h2>Venue location</h2>
            <div className="tw-venue">
              <div>
                <address><CornerUpRight aria-hidden="true" /> <span>{v.address}</span></address>
                <a className="tw-venue__link" href={mapsUrl} target="_blank" rel="noopener noreferrer">Open in maps <ArrowUpRight size={11} aria-hidden="true" /></a>
              </div>
              <div className="tw-venue__map">
                <Image src="/images/misc/map.webp" alt={`Map showing ${v.title}`} width={720} height={295} sizes="(max-width: 991px) 100vw, 40vw" />
                <span className="tw-venue__pin"><MapPin aria-hidden="true" /></span>
              </div>
            </div>
          </div>

          <div className="tw-detail-block">
            <h2>Sports &amp; facilities</h2>
            <ul className="tw-facilities">
              {v.facilities.map((f) => {
                const Icon = ICONS[f.icon];
                return <li key={f.text}><Icon aria-hidden="true" /> {f.text}</li>;
              })}
            </ul>
          </div>
        </article>

        <aside className="tw-aside" aria-label="Booking">
          <TicketPurchaseCard price={inrWhole(v.price)} unit="per court / hour" unitBelow href={`/sports/${v.slug}/book`} />
        </aside>
      </div>
      <div style={{ height: 24 }} />
    </div>
  );
}
