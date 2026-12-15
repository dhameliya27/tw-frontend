import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import SportCheckout from '@/components/SportCheckout';
import { SPORT_VENUES } from '@/data/mock';

export const metadata = { title: 'Checkout' };

export function generateStaticParams() {
  return SPORT_VENUES.map((v) => ({ slug: v.slug }));
}

export default async function SportCheckoutPage({ params }) {
  const { slug } = await params;
  if (!SPORT_VENUES.some((v) => v.slug === slug)) notFound();
  return (
    <Suspense fallback={<div className="tw-container tw-empty" role="status">Loading your booking…</div>}>
      <SportCheckout slug={slug} />
    </Suspense>
  );
}
