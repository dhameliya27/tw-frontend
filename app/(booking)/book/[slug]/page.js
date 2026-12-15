import { notFound } from 'next/navigation';
import BookingFlow from '@/components/BookingFlow';
import { EVENTS } from '@/data/mock';

export const metadata = { title: 'Select date, time & tickets' };

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export default async function BookPage({ params }) {
  const { slug } = await params;
  if (!EVENTS.some((e) => e.slug === slug)) notFound();
  return <BookingFlow slug={slug} />;
}
