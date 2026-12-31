'use client';

import { aboutImage } from '@/lib/data';
import { gsap } from '@/lib/gsap';
import Image from 'next/image';

import { useEffect, useRef } from 'react';

export default function About() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-heading', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-heading',
          start: 'top 85%',
        },
      });
      gsap.from('.about-fade', {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.about-fade',
          start: 'top 85%',
        },
      });
      gsap.fromTo(
        '.about-image',
        { scale: 1.2 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-image',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative w-full scroll-my-16 px-6 py-24 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
        <div className="about-fade relative aspect-[4/3] w-full overflow-hidden rounded-none md:aspect-auto md:h-full">
          <div className="about-image absolute inset-0">
            <Image
              src={aboutImage}
              alt="Architectural project by Xtian Architects"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center bg-[#f3f3f2] p-8">
          <h2 className="about-heading font-serif-display mb-5 text-2xl !font-medium">
            Architecture that responds to its setting
          </h2>
          <div className="space-y-6 text-base leading-relaxed text-[#4a4a46]">
            <p className="about-fade">
              Xtian Architects is a Kampala-based architecture practice working across Uganda and East Africa.
            </p>
            <p className="about-fade">
              Our work spans homes, workplaces, hospitality, and mixed-use projects. Each design begins with the
              character of its site, the needs of its users, and the realities of building and maintaining it well.
            </p>
            <p className="about-fade">
              From early feasibility to construction review, we bring the client, consultants, and local context into
              the design process. We look for clear planning, good daylight, considered material choices, and details
              that can be delivered with care.
            </p>
            <p className="about-fade">
              We are deliberate about how buildings meet their surroundings. Our approach is informed by climate,
              landscape, local craft, and the long-term value of adaptable, well-built places.
            </p>
          </div>

          <div className="about-fade mt-10 flex items-center gap-3">
            <a
              href="https://xtianarchitects.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-none bg-[#1a1a19] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3a3a37]">
              Learn more about us ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
