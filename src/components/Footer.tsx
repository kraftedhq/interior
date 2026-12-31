'use client';

import { footerNav, offices } from '@/lib/data';
import { gsap } from '@/lib/gsap';

import { useEffect, useRef } from 'react';

export default function Footer() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.footer-content', {
        opacity: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 60%',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" ref={root} className="relative overflow-hidden bg-[#161615] text-white">
      <div className="footer-content px-6 md:px-10">
        <div className="flex flex-col gap-8 border-b border-white/15 py-20 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-serif-display max-w-3xl text-4xl leading-tight md:text-5xl">
            Let’s talk about your space.
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:hello@interior.com"
              className="bg-white px-6 py-3.5 text-sm font-medium text-[#1a1a19] hover:bg-[#f3f3f2]">
              Send an enquiry ↗
            </a>
            <a
              href="tel:+256414000000"
              className="border border-white/50 px-6 py-3.5 text-sm font-medium hover:bg-white/10">
              Call the studio
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 py-16 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.5fr)]">
          {/* Column 1: Social media links alone */}
          <div>
            <p className="text-sm text-[#a8a8a2]">Follow</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 py-1 hover:underline">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 py-1 hover:underline">
                  <span className="inline-flex h-4 w-4 items-center justify-center text-xs font-semibold">in</span>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {Object.entries(footerNav).map(([heading, items]) => (
            <div key={heading}>
              <p className="text-sm text-[#a8a8a2]">{heading}</p>
              <ul className="mt-4 text-sm">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#contact" className="inline-block py-1.5 hover:underline">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {offices.map((office) => (
            <address key={office.city} className="col-span-2 text-sm leading-7 not-italic lg:col-span-1">
              <p className="mb-2 text-[#a8a8a2]">{office.city}</p>
              {office.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {office.phone && <p className="mt-3">{office.phone}</p>}
              {office.email && (
                <a href={`mailto:${office.email}`} className="underline underline-offset-4">
                  {office.email}
                </a>
              )}
            </address>
          ))}
        </div>{' '}
        <div className="flex items-center justify-between border-t border-white/15 py-6 text-sm text-[#a8a8a2]">
          <p>© {new Date().getFullYear()} Xtian Architects</p>
        </div>
      </div>
    </footer>
  );
}
