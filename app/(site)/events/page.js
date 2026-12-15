import { Suspense } from 'react';
import ListingPage from '@/components/ListingPage';
import { EVENT_FILTERS, EVENT_LIST } from '@/data/mock';

export const metadata = { title: 'Events in Surat' };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ListingPage
        kind="event"
        tint="events"
        title="Events in Surat"
        subtitle="Discover concerts, festivals, comedy shows and experiences happening around you."
        sideTitle="Explore events"
        sideSub="Find something you'll love."
        searchPlaceholder="Search events, artists or venues"
        filters={EVENT_FILTERS}
        items={EVENT_LIST}
        splitAt={6}
        nextTitle="Where to Next? ✨"
        nextSub="Pick a city and discover what’s happening there."
        noun="events"
      />
    </Suspense>
  );
}
