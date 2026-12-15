import { Suspense } from 'react';
import ListingPage from '@/components/ListingPage';
import { EXPERIENCE_FILTERS, EXPERIENCE_LIST } from '@/data/mock';

export const metadata = { title: 'Experiences in Surat' };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ListingPage
        kind="experience"
        tint="experiences"
        title="Experiences in Surat"
        subtitle="Discover unique activities, creative workshops, food adventures and memorable things to do around you."
        sideTitle="Find your sport"
        sideSub="Explore games, matches and activities near you."
        searchPlaceholder="Search sports, teams or venues"
        filters={EXPERIENCE_FILTERS}
        items={EXPERIENCE_LIST}
        noun="experiences"
      />
    </Suspense>
  );
}
