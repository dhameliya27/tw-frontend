import Link from 'next/link';
import { ChevronRight, Percent, ShieldCheck } from 'lucide-react';
import { ReportListing } from './EventDetailParts';
import { OFFERS } from '@/data/mock';

/** Sidebar booking section shared by the Single Event and Single Sport pages. */
export default function TicketPurchaseCard({ eyebrow, price, unit, unitBelow = false, note, href }) {
  const offer = OFFERS[0];
  return (
    <>
      <div className="tw-ticket">
        <div className="tw-buy">
          {eyebrow && <small>{eyebrow}</small>}
          <div className="tw-buy__price">
            {price}
            {!unitBelow && <span> {unit}</span>}
          </div>
          {unitBelow && <p className="tw-buy__unit">{unit}</p>}
          {note && <p className="tw-buy__note">{note}</p>}
          <Link href={href} className="tw-btn tw-btn--lg tw-btn--block">Book Tickets</Link>
        </div>
        <div className="tw-secure">
          <ShieldCheck aria-hidden="true" />
          <div><b>Secure booking</b><span>Clear pricing and booking confirmation</span></div>
        </div>
      </div>
      <Link href={href} className="tw-offer" aria-label={`${offer.title}. ${offer.text}`}>
        <span className="tw-offer__icon"><Percent aria-hidden="true" /></span>
        <span><b>{offer.title}</b><span>{offer.text}</span></span>
        <ChevronRight aria-hidden="true" />
      </Link>
      <ReportListing />
    </>
  );
}
