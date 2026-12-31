'use client';

import { showcaseImage } from '@/lib/data';
import { gsap } from '@/lib/gsap';
import Image from 'next/image';

import { useEffect, useRef } from 'react';

export default function Showcase() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.showcase-image',
        { scale: 1.15 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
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
    <section ref={root} className="relative h-[80vh] min-h-[500px] w-full overflow-hidden">
      <div className="showcase-image absolute inset-0">
        <Image src={showcaseImage} alt="Contemporary building facade" fill className="object-cover" sizes="100vw" />
      </div>
    </section>
  );
}
