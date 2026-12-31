'use client';

import { ScrollTrigger, gsap } from '@/lib/gsap';
import Lenis from 'lenis';

import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // lower wheelMultiplier = slower, lower lerp = heavier glide
    const lenis = new Lenis({ wheelMultiplier: 0.6, lerp: 0.08 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
