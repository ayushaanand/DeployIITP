"use client";

import React, { useState, useRef, useMemo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Search, FileSearch, ArrowUpRight } from 'lucide-react';
import { Heading, Text } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import { Publication } from '@/utils/getPublications';

interface PublicationsArchiveProps {
  publications: Publication[];
}

export const PublicationsArchive = ({ publications }: PublicationsArchiveProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPublications = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return publications.filter(pub =>
      pub.title.toLowerCase().includes(query) ||
      pub.authors.toLowerCase().includes(query) ||
      pub.journal.toLowerCase().includes(query) ||
      pub.year.includes(query)
    );
  }, [publications, searchQuery]);

  const parentRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line react-hooks/incompatible-library
  const virtualizer = useVirtualizer({
    count: filteredPublications.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 148,
    overscan: 5,
  });

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

      <div className="mb-8">
        <Heading className="mb-2 text-3xl md:text-4xl">Publication Archive</Heading>
        <div className="mb-1 h-1 w-12 rounded-full bg-action" />
        <Text className="mb-6 max-w-2xl">
          Search the complete database of {publications.length} publications by title, author, journal, or year.
        </Text>

        {/* Search bar with icon */}
        <div className="flex max-w-xl items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand/35" />
            <input
              type="text"
              placeholder="Search publications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-brand/3 w-full rounded-lg border border-brand/15 py-3 pl-10 pr-4 text-base text-brand transition-all placeholder:text-brand/35 focus:border-action focus:bg-surface focus:outline-none focus:ring-2 focus:ring-action/20"
            />
          </div>
          <Badge variant="outline">{filteredPublications.length} results</Badge>
        </div>
      </div>

      {/* Virtualized list */}
      <div
        ref={parentRef}
        className="border-brand/8 bg-brand/3 w-full overflow-y-auto rounded-card border"
        style={{ height: '600px', scrollbarWidth: 'thin' }}
      >
        {filteredPublications.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-brand/30">
            <FileSearch className="size-16" />
            <p className="text-sm font-medium">No publications match your search.</p>
          </div>
        ) : (
          <div
            style={{
              height: `${virtualizer.getTotalSize()}px`,
              width: '100%',
              position: 'relative',
            }}
          >
            {virtualizer.getVirtualItems().map((virtualItem) => {
              const pub = filteredPublications[virtualItem.index];
              return (
                <div
                  key={virtualItem.key}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: `${virtualItem.size}px`,
                    transform: `translateY(${virtualItem.start}px)`,
                  }}
                  className="p-2"
                >
                  <a
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    <div className="flex h-full flex-col justify-between rounded-lg border border-l-4 border-transparent border-l-action/20 bg-surface p-4 shadow-card transition-all duration-150 hover:border-l-action/70 hover:shadow-card-hover">
                      <div>
                        <div className="mb-1 flex items-start justify-between gap-4">
                          <p className="line-clamp-2 text-sm font-semibold leading-snug text-brand transition-colors group-hover:text-action">
                            {pub.title}
                          </p>
                          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-brand/20 transition-all group-hover:text-action" />
                        </div>
                        <p className="line-clamp-1 text-xs text-brand/55">{pub.authors}</p>
                      </div>
                      <div className="mt-2 flex items-end justify-between">
                        <p className="text-xs italic text-brand/40">{pub.journal}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{pub.year}</Badge>
                          {pub.citations > 0 && (
                            <span className="text-xs font-bold text-action">{pub.citations} cites</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
