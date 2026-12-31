'use client';

import { type BlogPost as BlogPostType, insights } from '@/lib/data';
import { gsap } from '@/lib/gsap';
import Image from 'next/image';
import Link from 'next/link';

import { useEffect, useRef } from 'react';

export default function BlogPost({ post }: { post: BlogPostType }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bp-fade', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
        },
      });

      gsap.utils.toArray<HTMLElement>('.bp-fade-scroll', root.current).forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const currentIndex = insights.findIndex((p) => p.slug === post.slug);
  const next = currentIndex === -1 ? insights[0] : insights[(currentIndex + 1) % insights.length];

  return (
    <div ref={root}>
      {/* Header */}
      <header className="bp-fade px-6 pt-28 pb-10 md:px-10 md:pt-36">
        <Link href="/insights" className="text-sm underline-offset-4 hover:underline">
          ← All insights
        </Link>
        <div className="mt-8 grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <h1 className="font-serif-display text-4xl leading-[1.1] md:text-6xl">{post.title}</h1>
          <div>
            <p className="text-lg leading-relaxed text-[#4a4a46] md:text-xl">{post.excerpt}</p>
            <p className="mt-4 border-t border-[#e4e4e1] pt-4 text-sm text-[#6b6b66]">
              {post.date} · {post.author.name}
            </p>
          </div>
        </div>
      </header>

      <div className="px-6 md:px-10">
        <div className="bp-fade relative aspect-[4/3] w-full md:aspect-auto md:h-[70svh]">
          <Image src={post.heroImage} alt={post.title} fill priority className="object-cover" sizes="100vw" />
        </div>
      </div>

      {/* Article: author aside, centred reading column */}
      <article className="grid gap-12 px-6 py-20 md:px-10 lg:grid-cols-[1fr_minmax(0,42rem)_1fr]">
        <div>
          <h2 className="sr-only">{post.heading}</h2>
          <div className="space-y-6">
            {post.paragraphs.map((p, i) => (
              <p
                key={i}
                className={i === 0 ? 'text-xl leading-relaxed md:text-2xl' : 'text-lg leading-[1.75] text-[#4a4a46]'}>
                {p}
              </p>
            ))}
          </div>
          {post.closingStatement && (
            <p className="mt-12 border-l-2 border-[#1a1a19] pl-6 text-2xl leading-snug">{post.closingStatement}</p>
          )}
        </div>
        <aside className="self-start border-t border-[#e4e4e1] pt-6 lg:sticky lg:top-24 lg:order-first lg:max-w-60">
          <div className="relative h-12 w-12 grayscale">
            <Image src={post.author.photo} alt="" fill className="object-cover" sizes="48px" />
          </div>
          <p className="mt-3 font-medium">{post.author.name}</p>
          <p className="text-sm text-[#6b6b66]">{post.author.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#55554f]">{post.author.bio}</p>
        </aside>
      </article>

      {/* Next post */}
      {next && (
        <section className="px-6 pb-20 md:px-10">
          <Link href={`/insights/${next.slug}`} className="group grid md:grid-cols-2 md:gap-5">
            <div className="relative aspect-[16/10]">
              <Image src={next.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div className="flex flex-col justify-center bg-[#f3f3f2] p-8 md:p-12">
              <p className="text-sm text-[#6b6b66]">Next article</p>
              <h3 className="font-serif-display mt-3 text-3xl leading-tight md:text-4xl">{next.title}</h3>
              <span className="mt-8 self-start border border-[#1a1a19] px-5 py-3 text-sm uppercase group-hover:bg-[#1a1a19] group-hover:text-white">
                Read article ↗
              </span>
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
