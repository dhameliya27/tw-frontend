import { ChevronRight } from 'lucide-react';
import FeaturedHero from '@/components/FeaturedHero';
import Carousel from '@/components/Carousel';
import { ArtistTile, ComingUp, ExperienceSection, HotThisWeek, OrganizerTile, SectionHead, TrendingSection, VenuesSection } from '@/components/HomeSections';
import { ARTISTS, FEATURED_SLIDES, HOT_THIS_WEEK, ORGANIZERS, TRENDING } from '@/data/mock';

export const metadata = { title: 'Explore events, movies, sports & experiences in Surat' };

export default function HomePage() {
  return (
    <>
      <FeaturedHero slides={FEATURED_SLIDES} />

      <ExperienceSection />

      <div style={{ paddingBlock: 24 }}><TrendingSection items={TRENDING} /></div>

      <section className="tw-container tw-section" aria-labelledby="orgs">
        <div className="tw-section__head">
          <h2 className="tw-section__title" id="orgs">Discover by organizer<ChevronRight size={18} aria-hidden="true" /></h2>
          <p className="tw-section__sub">Explore upcoming experiences from popular organizers.</p>
        </div>
        <Carousel cols={5} responsive={{
          0: { cols: 2 },
          576: { cols: 3 },
          768: { cols: 4 },
          1200: { cols: 5 },
        }} label="Organizers">
          {ORGANIZERS.map((o) => <OrganizerTile key={o.name} o={o} />)}
        </Carousel>
      </section>

      <div className="tw-container"><hr className="tw-divider" /></div>
      <VenuesSection />
      <HotThisWeek items={HOT_THIS_WEEK} />

      <section className="tw-container tw-section" aria-labelledby="artists">
        <div className="tw-section__head">
          <h2 className="tw-section__title" id="artists">Artists worth seeing live<ChevronRight size={14} aria-hidden="true" /></h2>
          <p className="tw-section__sub">Catch your favorite performers near you.</p>
        </div>
        <Carousel cols={5} label="Artists">
          {ARTISTS.map((a) => <ArtistTile key={a.name} a={a} />)}
        </Carousel>
      </section>

      <div className="tw-container"><hr className="tw-divider" /></div>
      <ComingUp />
    </>
  );
}
