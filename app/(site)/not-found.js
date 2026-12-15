import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="tw-container tw-no-results" style={{ margin: '64px auto' }}>
      <h1 className="tw-title-font" style={{ fontSize: '1.5rem' }}>We couldn’t find that page</h1>
      <p>The event may have ended or the link may be incorrect.</p>
      <Link href="/events" className="tw-btn">Browse events</Link>
    </div>
  );
}
