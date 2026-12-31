'use client';

import { processSteps } from '@/lib/data';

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

const iconAccents = [
  'text-[#5c6f68]', // muted sage
  'text-[#8c6b53]', // warm clay
  'text-[#56687a]', // slate blue
  'text-[#7a6855]', // sand umber
  'text-[#4f6d65]', // pine
  'text-[#6d5f75]', // dusty plum
  'text-[#966a42]', // ochre
  'text-[#4d6b73]', // petrol
  'text-[#6b6d52]', // olive
];

export default function Process() {
  const totalSteps = String(processSteps.length).padStart(2, '0');

  return (
    <section id="process" className="bg-[#f4f4f2] px-6 py-24 text-[#181817] md:px-12">
      <div className="mx-auto w-full">
        <header className="flex flex-col gap-3 border-b border-[#e2e2dd] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#6e6e68] uppercase">Process · 01–{totalSteps}</p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight md:text-6xl">Our design process</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5c5c56] md:text-base">
            A collaborative process that turns a clear reading of place into architecture built to last.
          </p>
        </header>

        <ol className="mt-10 grid grid-cols-1 gap-px bg-[#e2e2dd] sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <li
              key={step.number}
              className="flex flex-col justify-between bg-[#f4f4f2] p-7 transition-colors duration-300 hover:bg-white">
              <div className="flex items-center justify-between border-b border-[#e2e2dd] pb-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 ${iconAccents[i % iconAccents.length]}`}>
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
    </section>
  );
}
