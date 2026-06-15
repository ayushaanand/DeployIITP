import fs from 'fs';
import path from 'path';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  citations: number;
  href: string;
  isFeatured: boolean;
}

export function getPublications(): Publication[] {
  const dataDir = path.join(process.cwd(), 'src', 'data', 'publications');
  if (!fs.existsSync(dataDir)) return [];
  
  const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json'));
  const publications: Publication[] = files.map(file => {
    const filePath = path.join(dataDir, file);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContents) as Publication;
  });

  // Sort by citations by default
  return publications.sort((a, b) => b.citations - a.citations);
}

export function getFeaturedPublications(limit?: number): Publication[] {
  const pubs = getPublications().filter(p => p.isFeatured);
  if (limit) return pubs.slice(0, limit);
  return pubs;
}
