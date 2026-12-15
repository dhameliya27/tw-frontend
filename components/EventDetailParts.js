'use client';

import { useState } from 'react';
import { Check, ChevronDown, Flag, Share2 } from 'lucide-react';
import FavButton from './FavButton';

export function ShareActions({ title }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button type="button" className="tw-btn tw-btn--ghost" onClick={share} aria-live="polite" style={{ background: 'var(--tw-surface)' }}>
        {copied ? 'Link copied' : 'Share'} {copied ? <Check size={13} aria-hidden="true" /> : <Share2 size={13} aria-hidden="true" />}
      </button>
      <FavButton label={title} />
    </div>
  );
}

export function ReadMore({ paragraphs }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="tw-about">
      <p>{paragraphs[0]}</p>
      <p className={open ? '' : 'is-clamped'} id="about-more">{paragraphs[1]}</p>
      <button type="button" className="tw-read-more" aria-expanded={open} aria-controls="about-more" onClick={() => setOpen((o) => !o)}>
        {open ? 'Read less' : 'Read more'} <ChevronDown aria-hidden="true" />
      </button>
    </div>
  );
}

export function ReportListing() {
  const [sent, setSent] = useState(false);
  return (
    <button type="button" className="tw-report" onClick={() => setSent(true)} disabled={sent} aria-live="polite">
      {sent ? <Check size={12} aria-hidden="true" /> : <Flag size={12} aria-hidden="true" />}
      {sent ? 'Thanks, we’ll review this listing' : 'Report this listing'}
    </button>
  );
}
