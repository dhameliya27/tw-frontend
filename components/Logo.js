import Image from 'next/image';
import Link from 'next/link';

export default function Logo({ height = 34, forceDark = false }) {
  const w = Math.round(height * 3.1);
  return (
    <Link href="/" className="tw-logo" aria-label="Ticketwale home">
      {forceDark ? (
        <Image src="/images/brand/logo-dark.png" alt="Ticketwale" width={w} height={height} priority={false} style={{ height, width: 'auto' }} />
      ) : (
        <>
          <Image className="tw-logo__light" src="/images/brand/logo.png" alt="Ticketwale" width={w} height={height} priority style={{ height, width: 'auto' }} />
          <Image className="tw-logo__dark" src="/images/brand/logo-dark.png" alt="" aria-hidden="true" width={w} height={height} style={{ height, width: 'auto' }} />
        </>
      )}
    </Link>
  );
}
