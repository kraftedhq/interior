import ProjectDetail from '@/components/ProjectDetail';
import { featuredProjects, getProjectDetail } from '@/lib/data';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectDetail(slug);

  if (!project) {
    return { title: 'Project — Xtian Architects' };
  }

  return {
    title: `${project.name} — Xtian Architects`,
    description: project.statement,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectDetail(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="flex-1">
      <ProjectDetail project={project} />
    </main>
  );
}
