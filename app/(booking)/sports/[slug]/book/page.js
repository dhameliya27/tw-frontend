import { notFound } from 'next/navigation';
import SportBookingFlow from '@/components/SportBookingFlow';
import { SPORT_VENUES } from '@/data/mock';

export const metadata = { title: 'Select date, time & court' };

export function generateStaticParams() {
  return SPORT_VENUES.map((v) => ({ slug: v.slug }));
}

export default async function SportBookPage({ params }) {
  const { slug } = await params;
  if (!SPORT_VENUES.some((v) => v.slug === slug)) notFound();
  return <SportBookingFlow slug={slug} />;
}
