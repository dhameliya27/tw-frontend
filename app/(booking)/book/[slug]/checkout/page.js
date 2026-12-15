import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Checkout from '@/components/Checkout';
import { EVENTS } from '@/data/mock';

export const metadata = { title: 'Checkout' };

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export default async function CheckoutPage({ params }) {
  const { slug } = await params;
  if (!EVENTS.some((e) => e.slug === slug)) notFound();
  return (
    <Suspense fallback={<div className="tw-container tw-empty" role="status">Loading your order…</div>}>
      <Checkout slug={slug} />
    </Suspense>
  );
}
