import SiteHeader from '@/components/SiteHeader';
import InfoSidebar from '@/components/InfoSidebar';

export default function InfoLayout({ children }) {
  return (
    <>
      <SiteHeader variant="plain" />
      <div className="tw-info">
        <InfoSidebar />
        <main id="main" className="tw-info__main">{children}</main>
      </div>
    </>
  );
}
