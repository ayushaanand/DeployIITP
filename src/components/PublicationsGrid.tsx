import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import { getFeaturedPublications } from '@/utils/getPublications';
import { siteConfig } from '@/config/site';

export const PublicationsGrid = () => {
  const publications = getFeaturedPublications(siteConfig.publications.maxFeaturedCount);

  return (
    <Section id="publications" variant="alt" className="w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section header with gold underline bar */}
        <div className="mb-12 text-center">
          <Heading className="mb-3 text-3xl md:text-4xl">Featured Research</Heading>
          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-action" />
          <Text className="mx-auto max-w-2xl">
            Highlighting the most impactful publications, ranked by global citations.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {publications.map((pub) => (
            <a
              key={pub.id}
              href={pub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-touch flex-col"
            >
              <div className="flex h-full flex-col rounded-card border border-brand/10 bg-surface/80 p-5 shadow-card transition-all duration-200 group-hover:border-action/40 group-hover:shadow-card-hover">
                {/* Title first — most important */}
                <Heading as="h3" className="mb-2 text-base leading-snug transition-colors group-hover:text-action">
                  {pub.title}
                </Heading>

                {/* Authors */}
                <Text className="mb-3 line-clamp-2 text-sm text-brand/60">
                  {pub.authors}
                </Text>

                {/* Journal with left-border accent */}
                <p className="mt-auto border-l-2 border-action/30 pl-2 text-xs italic text-brand/45">
                  {pub.journal}
                </p>

                {/* Bottom row */}
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex gap-2">
                    <Badge variant="secondary">{pub.year}</Badge>
                    {pub.citations > 0 && (
                      <Badge variant="action">{pub.citations} cites</Badge>
                    )}
                  </div>
                  <ArrowUpRight className="size-4 text-brand/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-action" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-10 text-center">
          <Link
            href="/publications"
            className="inline-flex min-h-touch items-center gap-1 text-sm font-medium text-action transition-colors hover:text-action/80 hover:underline"
          >
            Explore Full Archive
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

      </div>
    </Section>
  );
};
