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

      gsap.utils.toArray<HTMLElement>('.bp-fade-scroll').forEach((el) => {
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
      <section className="bg-[#ffffff] px-6 pt-32 pb-16 md:px-10 md:pt-40">
        <div className="bp-fade max-w-5xl">
          <p className="text-xs text-[#6b6b66]">({post.date})</p>
          <h1 className="font-serif-display mt-4 text-4xl leading-[1.1] text-[#1a1a19] sm:text-5xl md:text-6xl">
            {post.title}
          </h1>
        </div>

        <div className="bp-fade mt-16 max-w-2xl md:mt-32">
          <p className="text-xs leading-relaxed text-[#55554f]">{post.excerpt}</p>
        </div>
      </section>

      {/* Hero image */}
      <section className="bp-fade relative aspect-[16/9] w-full md:aspect-[21/9]">
        <Image src={post.heroImage} alt={post.title} fill priority className="object-cover" sizes="100vw" />
      </section>

      {/* Article body */}
      <section className="bg-[#ffffff] px-6 py-24 md:px-10">
        <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-[220px_1fr]">
          {/* Left column: author card, bottom-anchored */}
          <div className="order-2 flex md:order-1 md:h-full md:flex-col md:justify-end">
            <div className="bp-fade-scroll flex items-start gap-3 md:block md:max-w-[200px]">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-none grayscale">
                <Image src={post.author.photo} alt={post.author.name} fill className="object-cover" sizes="40px" />
              </div>
              <div className="md:mt-3">
                <p className="text-sm font-medium text-[#1a1a19]">{post.author.name}</p>
                <p className="text-xs text-[#6b6b66]">{post.author.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#6b6b66]">{post.author.bio}</p>
              </div>
            </div>
          </div>

          {/* Right column: heading + article text */}
          <div className="order-1 max-w-2xl md:order-2">
            <h2 className="font-serif-display text-2xl leading-[1.25] text-[#1a1a19] sm:text-3xl">{post.heading}</h2>

            <div className="mt-8 space-y-5">
              {post.paragraphs.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-[#4a4a46]">
                  {p}
                </p>
              ))}
            </div>

            {post.closingStatement && (
              <p className="font-serif-display mt-10 text-xl leading-[1.4] text-[#1a1a19] sm:text-2xl">
                {post.closingStatement}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Next post */}
      {next && (
        <section className="relative flex h-[70svh] min-h-[480px] w-full items-center justify-center overflow-hidden">
          <Image src={next.image} alt={next.title} fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-black/45" />

          <div className="bp-fade-scroll relative z-10 flex flex-col items-center px-6 text-center">
            <p className="text-xs text-white/60">(Next)</p>
            <h3 className="font-serif-display mt-4 max-w-2xl text-3xl leading-[1.15] text-white sm:text-4xl md:text-5xl">
              {next.title}
            </h3>
            <Link
              href={`/insights/${next.slug}`}
              className="mt-8 inline-flex items-center gap-3 rounded-none bg-[#1a1a19] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3a37]">
              Read more
              <span className="flex h-6 w-6 items-center justify-center rounded-none bg-white/20">↗</span>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
