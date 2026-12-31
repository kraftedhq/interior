'use client';

import { insights } from '@/lib/data';
import { gsap } from '@/lib/gsap';
import Image from 'next/image';
import Link from 'next/link';

import { useEffect, useRef } from 'react';

export default function Insights() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.insight-card', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="insights" ref={root} className="bg-[#ffffff] px-6 py-24 md:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <p className="mb-4 text-sm tracking-wide text-[#6b6b66]">INSIGHTS</p>
        <h2 className="font-serif-display max-w-3xl text-3xl leading-[1.15] sm:text-4xl md:text-5xl">Insights</h2>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {insights
            .filter((post) => post.featured)
            .map((post) => (
              <Link key={post.title} href={`/insights/${post.slug}`} className="insight-card group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <p className="mt-4 text-xs text-[#6b6b66]">{post.date}</p>
                <h3 className="mt-2 text-lg leading-snug font-semibold">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4a46]">{post.excerpt}</p>
              </Link>
            ))}
        </div>

        <Link
          href="/insights"
          className="mt-14 inline-flex items-center gap-3 rounded-none bg-[#1a1a19] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3a37]">
          More from our blog
          <span className="flex h-6 w-6 items-center justify-center rounded-none bg-white/20">↗</span>
        </Link>
      </div>
    </section>
  );
}
