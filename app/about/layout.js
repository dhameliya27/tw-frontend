import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function AboutLayout({ children }) {
  return (
    <>
      <SiteHeader variant="plain" />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
