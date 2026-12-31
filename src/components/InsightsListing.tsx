'use client';

import { insights, insightsIntro } from '@/lib/data';
import { gsap } from '@/lib/gsap';
import Image from 'next/image';
import Link from 'next/link';

import { useEffect, useRef } from 'react';

export default function InsightsListing() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.il-fade', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
        },
      });

      gsap.utils.toArray<HTMLElement>('.il-fade-scroll').forEach((el) => {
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

  const featured = insights.filter((post) => post.featured);
  const rest = insights.filter((post) => !post.featured);
  const [heroPost, ...gridPosts] = rest;

  return (
    <div ref={root} className="bg-[#ffffff]">
      {/* Header */}
      <section className="px-6 pt-32 pb-16 md:px-10 md:pt-40">
        <p className="il-fade text-xs tracking-wide text-[#6b6b66]">{insightsIntro.label}</p>
        <h1 className="il-fade font-serif-display mt-6 max-w-3xl text-4xl leading-[1.2] text-[#1a1a19] sm:text-5xl md:text-6xl">
          {insightsIntro.heading}
        </h1>
      </section>

      {/* Featured articles */}
      {featured.length > 0 && (
        <section className="border-t border-[#e4e4e1] px-6 pt-8 pb-24 md:px-10">
          <p className="il-fade text-center text-xs font-medium tracking-wider text-[#6b6b66] uppercase">
            Featured articles
          </p>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {featured.map((post) => (
              <Link key={post.slug} href={`/insights/${post.slug}`} className="il-fade group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <h3 className="mt-4 text-lg leading-snug font-semibold text-[#1a1a19]">{post.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#4a4a46]">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Hero post */}
      {heroPost && (
        <section className="il-fade-scroll px-6 pb-16 md:px-10">
          <Link href={`/insights/${heroPost.slug}`} className="group block">
            <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[21/9]">
              <Image
                src={heroPost.image}
                alt={heroPost.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="100vw"
              />
            </div>
            <p className="mt-6 text-xs text-[#6b6b66]">{heroPost.date}</p>
            <h2 className="font-serif-display mt-2 max-w-2xl text-2xl leading-[1.2] text-[#1a1a19] sm:text-3xl">
              {heroPost.title}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#4a4a46]">{heroPost.excerpt}</p>
          </Link>
        </section>
      )}

      {/* Remaining articles grid */}
      {gridPosts.length > 0 && (
        <section className="px-6 pb-24 md:px-10">
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-3">
            {gridPosts.map((post) => (
              <Link key={post.slug} href={`/insights/${post.slug}`} className="il-fade-scroll group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                </div>
                <p className="mt-4 text-xs text-[#6b6b66]">{post.date}</p>
                <h3 className="mt-1 text-lg leading-snug font-semibold text-[#1a1a19]">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4a46]">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
