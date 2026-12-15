import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';

export default function AuthLayout({ children }) {
  return (
    <div className="tw-auth">
      <Image className="tw-auth__bg" src="/images/hero/navratri.webp" alt="" fill priority sizes="100vw" />
      <div className="tw-auth__shade" aria-hidden="true" />
      <Link href="/" className="tw-auth__close" aria-label="Close and return home"><X size={16} aria-hidden="true" /></Link>
      <main id="main" className="tw-auth__main">{children}</main>
    </div>
  );
}
