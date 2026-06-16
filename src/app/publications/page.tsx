import { PublicationsGrid } from '@/components/PublicationsGrid';
import { PublicationsArchive } from '@/components/PublicationsArchive';
import { getPublications } from '@/utils/getPublications';
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `Publications | ${siteConfig.siteName}`,
  description: "Complete archive of research publications, papers, and journal articles.",
};

export default function PublicationsPage() {
  const allPublications = getPublications();

  return (
    <main className="flex min-h-screen w-full flex-col items-center pt-16">
      <PublicationsGrid archiveHref="#archive" />
      <PublicationsArchive publications={allPublications} />
    </main>
  );
}
