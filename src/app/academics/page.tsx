import { Academics } from '@/components/Academics';
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `Academics | ${siteConfig.siteName}`,
  description: "Courses taught, PhD students mentored, and academic awards.",
};

export default function AcademicsPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between">
      <Academics />
    </main>
  );
}
