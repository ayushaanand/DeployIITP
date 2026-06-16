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
  const dataPath = path.join(process.cwd(), 'src', 'data', 'publications.json');
  if (!fs.existsSync(dataPath)) return [];
  
  const fileContents = fs.readFileSync(dataPath, 'utf8');
  const publications = JSON.parse(fileContents) as Publication[];

  // Sort by citations by default
  return publications.sort((a, b) => b.citations - a.citations);
}

export function getFeaturedPublications(limit?: number): Publication[] {
  const pubs = getPublications().filter(p => p.isFeatured);
  if (limit) return pubs.slice(0, limit);
  return pubs;
}
