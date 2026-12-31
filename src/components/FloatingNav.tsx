'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useEffect, useState } from 'react';

const links = ['Projects', 'Process', 'About', 'Insights', 'Contact'].map((label) => ({
  label,
  href: label === 'Insights' ? '/insights' : `/#${label.toLowerCase()}`,
}));

export default function FloatingNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = usePathname() === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open || !home;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid ? 'border-b border-[#e4e4e1] bg-white text-[#1a1a19]' : 'text-white'}`}>
      <nav className="flex h-16 items-center justify-between gap-3 px-5 md:px-10">
        <Link href="/" className="text-base font-semibold whitespace-nowrap sm:text-lg">
          Xtian Architects
        </Link>
        <div className="ml-auto flex items-center gap-4 md:order-last md:ml-7">
          {scrolled && (
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="bg-[#1a1a19] px-3 py-2 text-xs font-medium whitespace-nowrap text-white uppercase hover:bg-[#3a3a37] sm:px-4 sm:py-2.5">
              <span className="sm:hidden">Enquire</span>
              <span className="hidden sm:inline">Start a project</span> ↗
            </Link>
          )}
          <button className="py-2 text-sm uppercase md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        <ul
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col bg-white px-6 pb-4 text-[#1a1a19] md:static md:ml-auto md:flex md:flex-row md:gap-7 md:bg-transparent md:p-0 md:text-inherit`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm uppercase hover:underline md:py-2">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
