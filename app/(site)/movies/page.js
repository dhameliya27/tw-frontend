import { Suspense } from 'react';
import ListingPage from '@/components/ListingPage';
import { MOVIE_FILTERS, MOVIE_LIST } from '@/data/mock';

export const metadata = { title: 'Movies in Surat' };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ListingPage
        kind="movie"
        tint="movies"
        title="Movies in Surat"
        subtitle="Discover the latest movies, explore showtimes and book your next cinema experience."
        sideTitle="Find your movie"
        sideSub="Search and filter movies playing near you."
        searchPlaceholder="Search movies, actors or genres"
        filters={MOVIE_FILTERS}
        items={MOVIE_LIST}
        noun="movies"
      />
    </Suspense>
  );
}
