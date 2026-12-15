import { POLICIES } from '@/data/content';

export default function PolicyPage({ id }) {
  const doc = POLICIES[id];
  return (
    <article className="tw-doc">
      <h1>{doc.title}</h1>
      {doc.intro.map((t) => <p className="tw-doc__lead" key={t}>{t}</p>)}
      {doc.sections.map((sec, i) => (
        <section key={sec.h} aria-labelledby={`${id}-${i}`}>
          <h2 id={`${id}-${i}`}>{i + 1}. {sec.h}</h2>
          {sec.blocks.map((b, j) => (
            <div key={j} className="tw-doc__block">
              {b.sub && <h3>{String.fromCharCode(97 + sec.blocks.filter((x, k) => k < j && x.sub).length)}. {b.sub}</h3>}
              {b.p && <p>{b.p}</p>}
              {b.list && <ul>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>}
              {b.note && <p>{b.note}</p>}
            </div>
          ))}
        </section>
      ))}
    </article>
  );
}
