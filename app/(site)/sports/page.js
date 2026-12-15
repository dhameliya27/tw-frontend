import { Suspense } from 'react';
import ListingPage from '@/components/ListingPage';
import { SPORT_FILTERS, SPORT_LIST } from '@/data/mock';

export const metadata = { title: 'Sports in Surat' };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ListingPage
        kind="sport"
        tint="sports"
        title="Sports in Surat"
        subtitle="Discover live matches, sports tournaments, fitness activities and outdoor adventures near you."
        sideTitle="Find your sport"
        sideSub="Explore games, matches and activities near you."
        searchPlaceholder="Search sports, teams or venues"
        filters={SPORT_FILTERS}
        items={SPORT_LIST}
        noun="venues"
      />
    </Suspense>
  );
}
