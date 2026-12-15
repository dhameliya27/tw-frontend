import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import Logo from './Logo';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '@/data/mock';

const PERKS = [
  ['Earn FCOIN', 'Get 10% FCOIN on every eligible app booking.'],
  ['Instant Rewards', 'FCOIN is automatically added after a successful booking.'],
  ['Keep Earning', 'Get up to 5% FCOIN on eligible ticket purchases.'],
];

const SOCIAL = [
  [Instagram, 'Instagram'],
  [Linkedin, 'LinkedIn'],
  [Facebook, 'Facebook'],
  [Youtube, 'YouTube'],
  [Twitter, 'X (Twitter)'],
];

export default function SiteFooter() {
  return (
    <footer className="tw-footer">
      {/* <div className="tw-footer__pattern" aria-hidden="true" /> */}
      {/* <div className=""> */}
      <div className="position-relative">
        <div className="tw-footer__pattern" aria-hidden="true" />
        <div className="tw-container tw-footer__wrap">
          <div className="tw-footer__top">
            <div>
              <Logo height={28} forceDark />
              <Image className="tw-fcoin" src="/images/ui/fcoin.png" alt="FCOIN" width={372} height={74} />
              <p className="tw-footer__lede">Earn FCOIN when you book through the Ticketwale app.</p>
              <div className="tw-perks">
                {PERKS.map(([t, d]) => (
                  <div className="tw-perk" key={t}>
                    <b>{t}</b>
                    {d}
                  </div>
                ))}
              </div>
            </div>
            <div className="tw-qr">
              <div className="tw-qr__img">
                <Image src="/images/misc/qr.webp" alt="QR code to download the Ticketwale app" width={205} height={205} />
              </div>
              <div className="tw-qr__text">
                <b>Download the App</b>
                <span>Scan to get Ticketwale</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="tw-container tw-footer__wrap">
        <div className="tw-footer__cta">
          <Image src="/images/brand/ticket-icon.png" alt="" width={40} height={40} />
          <div>
            <h3>Have something worth sharing?</h3>
            <p>List your event on Ticketwale and reach your audience.</p>
          </div>
          <Link href="/about#get-started" className="tw-btn">Become an Organizer</Link>
        </div>
      </div>

      <div className="tw-container tw-footer__wrap">
        <div className="tw-footer__cols">
          <div className="tw-footer__brand">
            <p>India&apos;s platform for discovering events, sports and experiences.</p>
            <p>Your next great story starts with a ticket.</p>
            <div className="tw-social">
              {SOCIAL.map(([Icon, label]) => (
                <a key={label} href="https://www.ticketwale.com" target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <nav className="tw-footer__col" key={col.title} aria-label={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="position-relative">
        <div className="tw-footer__pattern_new" aria-hidden="true" />
        <div className="tw-container tw-footer__wrap">
          <div className="tw-footer__legal">
            <span>© 2026 Ticketwale. All rights reserved.</span>
            <ul>
              {LEGAL_LINKS.map(([label, href]) => (
                <li key={label}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="tw-footer__big" aria-hidden="true">Made for moments that matter</div>
        </div>
      </div>
    </footer>
  );
}
