import { PublicationsGrid } from '@/components/PublicationsGrid';
import { PublicationsArchive } from '@/components/PublicationsArchive';
import { getPublications } from '@/utils/getPublications';

export default function PublicationsPage() {
  const allPublications = getPublications();

  return (
    <main className="flex min-h-screen w-full flex-col items-center pt-16">
      <PublicationsGrid />
      <PublicationsArchive publications={allPublications} />
    </main>
  );
}
