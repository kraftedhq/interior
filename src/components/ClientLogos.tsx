'use client';

import { testimonial } from '@/lib/data';
import { gsap } from '@/lib/gsap';

import { useEffect, useRef, useState } from 'react';

// Invented placeholder brands: [name, mark path on a 24x24 grid]
const clientLogoGroups = [
  [
    ['Northfold', 'M3 21L12 3l9 18zM8 21l4-8 4 8'],
    ['Lumen & Co', 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 3v18'],
    ['Ardent', 'M4 20V10a8 8 0 0 1 16 0v10M9 20V11a3 3 0 0 1 6 0v9'],
    ['Kivu House', 'M3 11l9-8 9 8v10H3zM9 21v-6h6v6'],
    ['Solace', 'M3 16h18M6 16a6 6 0 0 1 12 0M7 20h10'],
  ],
  [
    ['Meridian', 'M3 3h18v18H3zM3 21L21 3'],
    ['Oakline', 'M12 21V9M12 3l7 9H5z'],
    ['Stonebridge', 'M3 19h18M3 9h18M5 19a7 8 0 0 1 14 0'],
    ['Verve', 'M3 5l9 15 9-15M8 5l4 7 4-7'],
    ['Halo Studio', 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4'],
  ],
];

const positions = [
  'md:justify-self-start',
  'md:justify-self-start md:mt-14',
  'md:justify-self-center',
  'md:justify-self-center md:mt-8',
  'md:justify-self-end',
];

export default function ClientLogos() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  const groupCount = clientLogoGroups.length;
  const logos = clientLogoGroups[groupIndex] ?? [];

  useEffect(() => {
    if (paused || groupCount <= 1) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      if (document.hidden) return;
      setGroupIndex((i) => (i + 1) % groupCount);
    }, 3400);

    return () => window.clearInterval(interval);
  }, [paused, groupCount]);

  useEffect(() => {
    const targets = textRefs.current.slice(0, logos.length).filter(Boolean);
    if (targets.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      gsap.set(targets, { clearProps: 'transform,opacity' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [groupIndex, logos.length]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-[#f4f4f2] px-6 py-24 text-[#181817] md:px-10">
      <div className="w-full">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#e2e2dd] pb-4">
          <p className="text-xs tracking-[0.18em] text-[#6e6e68] uppercase">Selected clients</p>

          {groupCount > 1 && (
            <div className="flex items-center gap-2" role="tablist" aria-label="Client logo groups">
              {clientLogoGroups.map((_, idx) => {
                const active = idx === groupIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show client group ${idx + 1}`}
                    onClick={() => setGroupIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      active ? 'w-6 bg-[#181817]' : 'w-2 bg-[#c8c8c2] hover:bg-[#8c8c86]'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 md:items-start md:gap-6">
          {logos.map(([logo, mark], i) => (
            <div
              key={`${groupIndex}-${logo}-${i}`}
              className={`flex aspect-square w-full max-w-[190px] items-center justify-center border border-[#e2e2dd] bg-white/80 p-5 text-center transition-colors duration-300 hover:border-[#181817]/30 hover:bg-white ${positions[i] ?? ''}`}>
              <div
                ref={(el) => {
                  textRefs.current[i] = el;
                }}
                className="flex flex-col items-center gap-3 text-xs font-medium tracking-[0.08em] text-[#181817] uppercase md:text-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                  className="h-10 w-10">
                  <path d={mark} />
                </svg>
                {logo}
              </div>
            </div>
          ))}
        </div>

        <figure className="mt-20 border-t border-[#e2e2dd] pt-12 md:grid md:grid-cols-[220px_1fr] md:gap-12">
          <figcaption className="mb-6 text-xs leading-relaxed tracking-[0.04em] text-[#6e6e68] md:mb-0">
            <p className="font-medium text-[#181817]">{testimonial.name}</p>
            <p className="mt-0.5">{testimonial.role}</p>
          </figcaption>

          <blockquote className="font-serif-display max-w-3xl text-2xl leading-[1.25] tracking-tight text-[#181817] sm:text-3xl md:text-4xl">
            {testimonial.quote}
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
