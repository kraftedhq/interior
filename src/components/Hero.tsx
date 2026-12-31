import { heroImage } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full items-end">
      <Image
        src={heroImage}
        alt="Contemporary architecture in a landscaped setting"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/45" />
      <div className="relative flex w-full flex-col gap-8 px-6 py-10 text-white md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <h1 className="font-serif-display max-w-2xl text-4xl leading-tight md:text-5xl">
            Architecture rooted in East Africa
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85">
            Thoughtful buildings, responsive to climate and made for everyday life.
          </p>
        </div>
        <Link
          href="#contact"
          className="self-start bg-white px-6 py-3.5 text-sm font-medium text-[#1a1a19] uppercase hover:bg-[#f3f3f2] md:self-auto">
          Start a project ↗
        </Link>
      </div>
    </section>
  );
}
