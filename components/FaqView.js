'use client';

import { useEffect, useState } from 'react';
import { FAQ_SECTIONS } from '@/data/content';

export default function FaqView() {
  const [active, setActive] = useState(FAQ_SECTIONS[0].id);

  useEffect(() => {
    const els = FAQ_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-90px 0px -65% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="tw-faq">
      <article className="tw-faq__main">
        <p className="tw-eyebrow">Got questions? We’ve got answers.</p>
        <h1 className="tw-info__title">Frequently Asked Questions</h1>
        {FAQ_SECTIONS.map((sec) => (
          <section key={sec.id} id={sec.id} aria-labelledby={`${sec.id}-h`}>
            <h2 id={`${sec.id}-h`}>{sec.title}</h2>
            <ol>
              {sec.items.map(([q, a]) => (
                <li key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </article>
      <nav className="tw-faq__toc" aria-label="On this page">
        <ul>
          {FAQ_SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''} onClick={() => setActive(s.id)}>{s.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
