import { BookingFooter } from '@/components/BookingShell';

export default function BookingLayout({ children }) {
  return (
    <div className="tw-book">
      <main id="main" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</main>
      <BookingFooter />
    </div>
  );
}
