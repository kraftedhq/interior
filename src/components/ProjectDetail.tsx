'use client';

import { type ProjectDetail as ProjectDetailType, featuredProjects } from '@/lib/data';
import { gsap } from '@/lib/gsap';
import Image from 'next/image';
import Link from 'next/link';

import { useEffect, useRef } from 'react';

export default function ProjectDetail({ project }: { project: ProjectDetailType }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.pd-fade').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const upNext = featuredProjects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div ref={root}>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden pb-12">
        <div className="absolute inset-0">
          <Image src={project.heroImage} alt={project.name} fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
          <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-black/70 to-transparent" />
        </div>

        {/* Meta bar */}
        <div className="absolute inset-x-0 top-24 z-10 grid grid-cols-2 gap-6 px-6 sm:grid-cols-4 md:px-10">
          <div>
            <p className="text-xs text-white/60">Client</p>
            <p className="mt-1 text-sm text-white">{project.client}</p>
          </div>
          <div>
            <p className="text-xs text-white/60">Size</p>
            <p className="mt-1 text-sm text-white">{project.size}</p>
          </div>
          <div>
            <p className="text-xs text-white/60">Location</p>
            <p className="mt-1 text-sm text-white">{project.location}</p>
          </div>
          <div>
            <p className="text-xs text-white/60">Completed</p>
            <p className="mt-1 text-sm text-white">{project.completed}</p>
          </div>
        </div>

        <div className="relative z-10 px-6 text-white md:px-10">
          <h1 className="font-serif-display text-4xl md:text-6xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 md:text-xl">{project.statement}</p>
        </div>
      </section>

      {/* Overview */}
      <section className="pd-fade grid gap-6 px-6 py-20 md:grid-cols-3 md:px-10">
        <h2 className="font-serif-display text-2xl !font-medium">About the project</h2>
        <div className="max-w-2xl space-y-5 md:col-span-2">
          {project.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-[#4a4a46]">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#f3f3f2] px-6 py-20 md:px-10">
        <h2 className="font-serif-display text-2xl !font-medium">Process</h2>
        <ol className="mt-8 grid gap-px bg-[#dededb] sm:grid-cols-2 lg:grid-cols-3">
          {project.processList.map((step, i) => (
            <li key={step} className="flex min-h-36 flex-col justify-between gap-8 bg-white p-6">
              <span className="text-sm text-[#6b6b66]">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-lg font-medium">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Main gallery row: side image + large image */}
      <section className="pd-fade grid grid-cols-1 gap-px bg-[#ffffff] md:grid-cols-[1fr_2.4fr]">
        <div className="relative aspect-[4/3] w-full md:aspect-auto">
          <Image
            src={project.gallerySide}
            alt={project.name}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 30vw, 100vw"
          />
        </div>
        <div className="relative aspect-[16/10] w-full md:aspect-auto">
          <Image
            src={project.galleryMain}
            alt={project.name}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 70vw, 100vw"
          />
        </div>
      </section>
      {project.gallerySideCaption && (
        <p className="px-6 pt-3 pb-24 text-xs leading-relaxed text-[#6b6b66] md:max-w-md md:px-10 md:pb-32">
          {project.gallerySideCaption}
        </p>
      )}

      {/* Mid statement + images */}
      {project.midStatement && (
        <section className="bg-[#ffffff] px-6 pb-24 md:px-10">
          <p className="pd-fade font-serif-display max-w-3xl text-xl leading-[1.4] text-[#1a1a19] sm:text-2xl md:text-3xl">
            {project.midStatement}
          </p>

          {(project.midImageSmall || project.midImageLarge) && (
            <div className="pd-fade mt-14 grid grid-cols-1 gap-8 md:grid-cols-[1fr_2.2fr] md:items-start">
              {project.midImageSmall && (
                <div className="relative aspect-square w-full max-w-[280px]">
                  <Image src={project.midImageSmall} alt={project.name} fill className="object-cover" sizes="280px" />
                </div>
              )}
              {project.midImageLarge && (
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={project.midImageLarge}
                    alt={project.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 60vw, 100vw"
                  />
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Selected views masonry */}
      {project.selectedViews && project.selectedViews.length > 0 && (
        <section className="bg-[#ffffff] px-6 pb-24 md:px-10">
          <div className="pd-fade flex flex-col justify-between gap-4 border-t border-[#e4e4e1] pt-8 sm:flex-row sm:items-end">
            <h3 className="font-serif-display text-3xl text-[#1a1a19] md:text-4xl">Selected views</h3>
            {project.selectedViewsText && (
              <p className="max-w-xs text-xs leading-relaxed text-[#6b6b66]">{project.selectedViewsText}</p>
            )}
          </div>

          <div className="pd-fade mt-10 columns-2 gap-4 sm:columns-3 md:columns-5 [&>*]:mb-4">
            {project.selectedViews.map((src, i) => (
              <div
                key={i}
                className="relative w-full break-inside-avoid overflow-hidden bg-[#f3f3f2]"
                style={{ aspectRatio: i % 3 === 0 ? '3/4' : '4/5' }}>
                <Image
                  src={src}
                  alt={`${project.name} detail ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 20vw, 33vw"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Approach paragraphs + full width image */}
      {project.approachParagraphs && (
        <section className="bg-[#ffffff] px-6 pb-24 md:px-10">
          <p className="pd-fade text-xs tracking-wider text-[#6b6b66] uppercase">APPROACH</p>
          <div className="pd-fade mt-4 max-w-3xl space-y-2">
            {project.approachParagraphs.map((p, i) => (
              <p key={i} className="font-serif-display text-2xl leading-[1.35] text-[#1a1a19] sm:text-3xl md:text-4xl">
                {p}
              </p>
            ))}
          </div>

          {project.approachFullImage && (
            <div className="pd-fade relative mt-14 aspect-[16/8] w-full">
              <Image src={project.approachFullImage} alt={project.name} fill className="object-cover" sizes="100vw" />
            </div>
          )}
        </section>
      )}

      {/* Progress */}
      {project.progressItems && project.progressItems.length > 0 && (
        <section className="bg-[#ffffff] px-6 pb-24 md:px-10">
          <div className="pd-fade grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <h3 className="font-serif-display text-3xl text-[#1a1a19] md:text-4xl">Progress</h3>
              {project.progressText && (
                <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#6b6b66]">{project.progressText}</p>
              )}
            </div>

            <div className="space-y-10 md:col-span-2">
              {project.progressItems.map((item, i) => (
                <div key={i} className="pd-fade">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={item.image}
                      alt={item.caption}
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 60vw, 100vw"
                    />
                  </div>
                  <p className="mt-3 max-w-md text-xs leading-relaxed text-[#6b6b66]">{item.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quote */}
      {project.quote && (
        <section className="border-t border-[#e4e4e1] bg-[#ffffff] px-6 py-24 md:px-10">
          <div className="pd-fade grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <p className="text-sm font-medium text-[#1a1a19]">{project.quote.name}</p>
              <p className="mt-1 text-sm text-[#6b6b66]">{project.quote.role}</p>
            </div>
            <div className="space-y-6 md:col-span-2 md:max-w-2xl">
              {project.quote.lines.map((line, i) => (
                <p key={i} className="font-serif-display text-xl leading-[1.45] text-[#1a1a19] sm:text-2xl">
                  {i === 0 && <span className="mr-1 text-[#6b6b66]">&ldquo;</span>}
                  {line}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Drawings & details */}
      {project.drawingsItems && project.drawingsItems.length > 0 && (
        <section className="bg-[#ffffff] px-6 pb-24 md:px-10">
          <div className="pd-fade flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="font-serif-display text-3xl text-[#1a1a19] md:text-4xl">Drawings &amp; details</h3>
            {project.drawingsText && (
              <p className="max-w-xs text-xs leading-relaxed text-[#6b6b66]">{project.drawingsText}</p>
            )}
          </div>

          <div className="pd-fade mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {project.drawingsItems.map((item, i) => (
              <div key={i}>
                <div className="relative aspect-[4/3] w-full bg-white">
                  <Image
                    src={item.image}
                    alt={item.caption ?? project.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 45vw, 100vw"
                  />
                </div>
                {item.caption && <p className="mt-3 text-xs leading-relaxed text-[#6b6b66]">{item.caption}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Brief statement + side image */}
      {project.briefStatement && (
        <section className="bg-[#ffffff] px-6 pb-24 md:px-10">
          <div className="pd-fade grid grid-cols-1 gap-10 md:grid-cols-[2.2fr_1fr] md:items-start">
            <p className="font-serif-display text-2xl leading-[1.4] text-[#1a1a19] sm:text-3xl">
              {project.briefStatement}
            </p>
            {project.briefImage && (
              <div className="relative aspect-[4/5] w-full max-w-xs justify-self-end">
                <Image src={project.briefImage} alt={project.name} fill className="object-cover" sizes="280px" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Programme paragraphs + image */}
      {project.programmeParagraphs && (
        <section className="bg-[#ffffff] px-6 pb-24 md:px-10">
          <div className="pd-fade grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start">
            {project.programmeImage && (
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={project.programmeImage}
                  alt={project.name}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 45vw, 100vw"
                />
              </div>
            )}
            <div className="space-y-4">
              {project.programmeParagraphs.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-[#4a4a46]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Up next */}
      {upNext.length > 0 && (
        <section className="border-t border-[#e4e4e1] bg-[#ffffff] px-6 py-24 md:px-10">
          <h3 className="pd-fade font-serif-display text-3xl text-[#1a1a19] md:text-4xl">Up next</h3>

          <div className="pd-fade mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {upNext.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f3f3f2]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                </div>
                <p className="mt-3 text-xs text-[#6b6b66]">{p.category}</p>
                <h4 className="mt-1 text-lg font-medium text-[#1a1a19] group-hover:text-[#6b6b66]">{p.name}</h4>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
