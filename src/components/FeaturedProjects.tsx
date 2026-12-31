import { featuredProjects } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedProjects() {
  return (
    <section id="projects" aria-label="Featured projects" className="w-full">
      {featuredProjects.map((p) => (
        <Link
          key={p.slug}
          href={`/projects/${p.slug}`}
          className="sticky top-0 flex h-svh min-h-[480px] w-full items-center justify-center overflow-hidden text-white focus-visible:-outline-offset-8">
          <Image src={p.image} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative px-6 text-center">
            <h2 className="text-4xl font-medium md:text-6xl">{p.name}</h2>
            <p className="mt-3 text-sm uppercase">
              {p.category}, {p.tag}
            </p>
          </div>
        </Link>
      ))}
    </section>
  );
}
