import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/data/content';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  return { title: post ? post.title : 'Blog' };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <div className="tw-post">
      <article className="tw-post__main">
        <nav className="tw-crumbs" aria-label="Breadcrumb">
          <Link href="/blog">Blogs</Link> <span aria-hidden="true">›</span> <span>{post.title.split(' ').slice(0, 3).join(' ')}…</span>
        </nav>
        <span className="tw-blogcard__tag">{post.category}</span>
        <h1 className="tw-info__title tw-post__title">{post.title}</h1>
        {post.intro.map((t) => <p key={t}>{t}</p>)}
        {post.body.map((sec, i) => (
          <section key={sec.h}>
            <h2>{i + 1}. {sec.h}</h2>
            {sec.p.map((t) => <p key={t}>{t}</p>)}
            {sec.list && <ul>{sec.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            {sec.after && <p>{sec.after}</p>}
          </section>
        ))}
      </article>
      <aside className="tw-post__ad" aria-hidden="true" />
    </div>
  );
}
