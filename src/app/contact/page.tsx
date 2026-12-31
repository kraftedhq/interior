import ContactForm from '@/components/ContactForm';
import { offices } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Contact us | Xtian Architects' };

export default function ContactPage() {
  return (
    <main className="grid gap-12 px-6 pt-32 pb-24 md:grid-cols-2 md:px-10">
      <div>
        <h1 className="font-serif-display text-4xl md:text-6xl">Contact us</h1>
        <p className="mt-4 max-w-md text-lg text-[#55554f]">
          Tell us about your space, your timeline and what you have in mind.
        </p>
        {offices.map((office) => (
          <address key={office.city} className="mt-10 leading-7 not-italic">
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
      </div>
      <ContactForm />
    </main>
  );
}
