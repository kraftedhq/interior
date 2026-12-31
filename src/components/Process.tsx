'use client';

import { processSteps } from '@/lib/data';
import { gsap } from '@/lib/gsap';

import { useEffect, useRef } from 'react';

// One icon per step, in the same order as processSteps.
const icons = [
  'M4 5h16v11H9l-5 4z', // conversation
  'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4a2 2 0 0 0 0 4z', // site
  'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', // pencil
  'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', // layers
  'M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2', // ruler
  'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7', // documents
  'M4 17h16M6 17v-3a6 6 0 0 1 12 0v3M10 8V5h4v3', // hard hat
  'M5 4h14v17H5zM9 4V2h6v2M8 13l3 3 5-6', // checklist
  'M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5', // review loop
];

export default function Process() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Reduced motion keeps the plain sideways-scrolling row.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const el = track.current;
        const vp = viewport.current;
        if (!el || !vp || !el.lastElementChild) return;

        const distance = () => {
          const last = el.lastElementChild as HTMLElement;
          const styles = getComputedStyle(el);
          const padRight = parseFloat(styles.paddingRight) || 0;
          const end = last.offsetLeft + last.offsetWidth + padRight;
          return Math.max(0, end - vp.clientWidth);
        };

        gsap.set(vp, { overflow: 'hidden' });

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        timeline.to(el, { x: () => -distance() }, 0).fromTo(bar.current, { scaleX: 0 }, { scaleX: 1 }, 0);
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  const totalSteps = String(processSteps.length).padStart(2, '0');

  return (
    <div id="process">
      <section ref={section} className="flex min-h-svh flex-col justify-center bg-[#f4f4f2] py-16 text-[#181817]">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col">
          <header className="flex flex-col gap-3 px-6 md:flex-row md:items-end md:justify-between md:px-12">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#6e6e68] uppercase">Process · 01–{totalSteps}</p>
              <h2 className="font-serif-display mt-2 text-4xl tracking-tight md:text-6xl">Our design process</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5c5c56] md:text-base">
              A collaborative process that turns a clear reading of place into architecture built to last.
            </p>
          </header>

          <div ref={viewport} className="mt-10 overflow-x-auto">
            <ol ref={track} className="flex items-stretch gap-px bg-[#e2e2dd] px-6 md:px-12">
              {processSteps.map((step, i) => (
                <li
                  key={step.number}
                  className="flex min-h-[300px] shrink-0 basis-[84%] flex-col justify-between bg-[#f4f4f2] p-7 transition-colors duration-300 hover:bg-white sm:basis-[calc(50%-0.5px)] lg:basis-[calc(25%-0.75px)]">
                  <div className="flex items-center justify-between border-b border-[#e2e2dd] pb-5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5 text-[#181817]">
                      <path d={icons[i % icons.length]} />
                    </svg>
                    <span className="text-xs tracking-[0.14em] text-[#767670] tabular-nums">{step.number}</span>
                  </div>

                  <div className="pt-8">
                    <h3 className="text-base font-medium tracking-[-0.01em] text-[#181817] md:text-lg">{step.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5c5c56]">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex items-center gap-4 px-6 md:px-12">
            <div aria-hidden="true" className="h-px flex-1 bg-[#dcdcd6]">
              <div ref={bar} className="h-full origin-left scale-x-0 bg-[#181817]" />
            </div>
            <span className="text-[11px] tracking-[0.16em] text-[#767670] uppercase tabular-nums">Scroll</span>
          </div>
        </div>
      </section>
    </div>
  );
}
