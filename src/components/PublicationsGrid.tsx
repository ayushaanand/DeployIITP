import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import { getFeaturedPublications } from '@/utils/getPublications';
import { siteConfig } from '@/config/site';

interface Props {
  archiveHref?: string;
}

export const PublicationsGrid = ({ archiveHref = "/publications" }: Props = {}) => {
  const publications = getFeaturedPublications(siteConfig.publications.maxFeaturedCount);

  return (
    <Section id="featured" variant="alt" className="w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section header with gold underline bar */}
        <div className="mb-12 text-center">
          <span className="label-eyebrow">RESEARCH HIGHLIGHTS</span>
          <Heading className="mb-6 text-3xl md:text-4xl">Featured Research</Heading>
          <div className="gold-rule mx-auto mb-8 w-1/2 max-w-xs" />
          <Text className="mx-auto max-w-2xl">
            Highlighting the most impactful publications, ranked by global citations.
          </Text>
        </div>

        <div className="columns-1 gap-5 md:columns-2 xl:columns-3">
          {publications.map((pub) => (
            <a
              key={pub.id}
              href={pub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mb-5 block break-inside-avoid outline-none"
            >
              <div className="relative overflow-hidden rounded-card border border-brand/10 bg-surface p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-action/40">
                
                {/* Title */}
                <Heading as="h3" className="relative z-10 mb-3 text-lg leading-snug transition-colors group-hover:text-action">
                  {pub.title}
                </Heading>

                {/* Authors */}
                <Text className="relative z-10 mb-4 text-sm font-medium text-brand/60">
                  {pub.authors}
                </Text>

                {/* Journal block with subtle background */}
                <div className="relative z-10 mb-5 rounded-lg border-l-2 border-action/40 bg-brand/5 p-3">
                  <p className="text-xs italic leading-relaxed text-brand/70">
                    {pub.journal}
                  </p>
                </div>

                {/* Bottom row metadata */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="bg-surface">{pub.year}</Badge>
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
            href={archiveHref}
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
