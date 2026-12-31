import About from '@/components/About';
import ClientLogos from '@/components/ClientLogos';
import FeaturedProjects from '@/components/FeaturedProjects';
import Hero from '@/components/Hero';
import Insights from '@/components/Insights';
import Process from '@/components/Process';
import Showcase from '@/components/Showcase';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <FeaturedProjects />
      <Process />
      <ClientLogos />
      <Showcase />
      <Insights />
    </main>
  );
}
