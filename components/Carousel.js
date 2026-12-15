'use client';

import { Children, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/** Scroll-snap carousel with arrow buttons and page dots. `cols` is the desktop item count. */
export default function Carousel({ cols = 4, label, children }) {
  const track = useRef(null);
  const [state, setState] = useState({ index: 0, pages: 1 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const pages = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    const index = Math.min(pages - 1, Math.round(el.scrollLeft / el.clientWidth));
    setState((s) => (s.index === index && s.pages === pages ? s : { index, pages }));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const go = (dir) => {
    const el = track.current;
    el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' });
  };

  const items = Children.toArray(children);

  return (
    <div className="tw-carousel" data-cols={cols} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="tw-carousel__track" ref={track} onScroll={measure} tabIndex={0}>
        {items.map((child, i) => (
          <div className="tw-carousel__item" key={i}>{child}</div>
        ))}
      </div>
      <div className="tw-carousel__nav">
        <button type="button" className="tw-icon-btn" aria-label="Previous" onClick={() => go(-1)} disabled={state.index === 0}>
          <ArrowLeft size={14} />
        </button>
        <div className="tw-carousel__dots" aria-hidden="true">
          {Array.from({ length: Math.min(state.pages, 5) }, (_, i) => (
            <i key={i} className={i === state.index ? 'is-active' : ''} />
          ))}
        </div>
        <button type="button" className="tw-icon-btn" aria-label="Next" onClick={() => go(1)} disabled={state.index >= state.pages - 1}>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
