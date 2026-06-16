import { Research } from '@/components/Research';
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `Research | ${siteConfig.siteName}`,
  description: "Research themes, laboratory facilities, and equipment details.",
};

export default function ResearchPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between">
      <Research />
    </main>
  );
}
