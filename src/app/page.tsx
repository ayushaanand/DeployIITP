import { Hero } from '@/components/Hero';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center">
      <Hero />
      <ExperienceTimeline />
    </main>
  );
}
