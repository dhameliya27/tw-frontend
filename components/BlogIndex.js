'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/content';

export default function BlogIndex() {
  const [cat, setCat] = useState(BLOG_CATEGORIES[0]);
  const posts = cat === BLOG_CATEGORIES[0] ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === cat);
  return (
    <div className="tw-blog">
      <p className="tw-eyebrow">Discover &amp; get inspired</p>
      <h1 className="tw-info__title">Blogs</h1>
      <div className="tw-chip-row tw-blog__chips" role="group" aria-label="Filter articles">
        {BLOG_CATEGORIES.map((c) => (
          <button key={c} type="button" className={`tw-chip tw-chip--solid${c === cat ? ' is-active' : ''}`} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      {posts.length ? (
        <div className="tw-blog__grid">
          {posts.map((p) => (
            <article className="tw-blogcard" key={p.slug}>
              <div className="tw-blogcard__img" aria-hidden="true" />
              <div className="tw-blogcard__body">
                <span className="tw-blogcard__tag">{p.category}</span>
                <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
                <p>{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="tw-blogcard__more">Read the guide <ArrowRight size={12} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="tw-empty">No articles in this category yet.</p>
      )}
    </div>
  );
}
