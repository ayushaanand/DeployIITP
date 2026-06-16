"use client";

import React, { useState, useMemo } from 'react';
import { Search, FileSearch, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Heading, Text } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import { Publication } from '@/utils/getPublications';
import { siteConfig } from '@/config/site';
import { CitationsChart } from '@/components/CitationsChart';

interface PublicationsArchiveProps {
  publications: Publication[];
}

export const PublicationsArchive = ({ publications }: PublicationsArchiveProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  
  const itemsPerPage = siteConfig.publications.itemsPerPage || 20;

  const availableYears = useMemo(() => {
    const years = new Set<string>();
    publications.forEach(pub => {
      if (pub.year !== "Unknown") years.add(pub.year);
    });
    return ["All", ...Array.from(years).sort((a, b) => parseInt(b) - parseInt(a))];
  }, [publications]);

  const filteredPublications = useMemo(() => {
    const query = searchQuery.toLowerCase();
    
    // Filter
    let filtered = publications.filter(pub => {
      const matchesSearch = pub.title.toLowerCase().includes(query) ||
        pub.authors.toLowerCase().includes(query) ||
        pub.journal.toLowerCase().includes(query) ||
        pub.year.includes(query);
        
      const matchesYear = selectedYear === "All" || pub.year === selectedYear;
      
      return matchesSearch && matchesYear;
    });
    
    // Sort
    filtered = filtered.sort((a, b) => {
      if (sortOrder === "desc") {
        return b.citations - a.citations;
      } else {
        return a.citations - b.citations;
      }
    });
    
    return filtered;
  }, [publications, searchQuery, selectedYear, sortOrder]);

  const totalPages = Math.ceil(filteredPublications.length / itemsPerPage);

  const paginatedPublications = filteredPublications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div id="archive" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 scroll-mt-24">

      <div className="mb-8">
        <Heading className="mb-2 text-3xl md:text-4xl">Publication Archive</Heading>
        <div className="mb-1 h-1 w-12 rounded-full bg-action" />
      </div>

      {/* Chart comes first */}
      <div className="mb-8">
        <CitationsChart publications={publications} />
      </div>

      {/* Search Header and Controls */}
      <div className="mb-8">
        <Text className="mb-6 max-w-2xl text-lg font-medium">
          Search the complete database of {publications.length} publications by title, author, journal, or year.
        </Text>

        {/* Faceted Controls */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex max-w-xl flex-1 items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand/35" />
              <input
                type="text"
                aria-label="Search publications"
                placeholder="Search publications..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-brand/3 w-full rounded-lg border border-brand/15 py-2 pl-10 pr-4 text-sm text-brand transition-all placeholder:text-brand/35 focus:border-action focus:bg-surface focus:outline-none focus:ring-2 focus:ring-action/20"
              />
            </div>
            <Badge variant="outline">{filteredPublications.length} results</Badge>
          </div>
          
          <div className="flex items-center gap-3">
            <select
              value={selectedYear}
              onChange={(e) => {
                setSelectedYear(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-brand/15 bg-surface px-3 py-2 text-sm text-brand outline-none focus:border-action focus:ring-1 focus:ring-action"
              aria-label="Filter by Year"
            >
              {availableYears.map(year => (
                <option key={year} value={year}>{year === "All" ? "All Years" : year}</option>
              ))}
            </select>

            <button
              onClick={() => setSortOrder(prev => prev === "desc" ? "asc" : "desc")}
              className="rounded-lg border border-brand/15 bg-surface px-3 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand/5 focus:outline-none"
            >
              Citations {sortOrder === "desc" ? "↓" : "↑"}
            </button>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {filteredPublications.length === 0 ? (
          <div className="bg-brand/3 flex flex-col items-center justify-center gap-4 rounded-xl border border-brand/10 py-20 text-brand/30">
            <FileSearch className="size-16" />
            <p className="text-sm font-medium">No publications match your search.</p>
          </div>
        ) : (
          paginatedPublications.map((pub) => (
            <a
              key={pub.id}
              href={pub.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="flex flex-col justify-between rounded-lg border border-l-4 border-brand/5 border-transparent border-l-action/20 bg-surface p-4 shadow-sm transition-all duration-150 hover:border-l-action/70 hover:shadow-md md:flex-row md:items-end">
                <div className="flex-1 md:pr-6">
                  <div className="mb-1 flex items-start justify-between gap-4 md:justify-start">
                    <p className="text-sm font-semibold leading-snug text-brand transition-colors group-hover:text-action">
                      {pub.title}
                    </p>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-brand/20 transition-all group-hover:text-action md:hidden" />
                  </div>
                  <p className="mb-2 text-xs text-brand/55 md:mb-1">{pub.authors}</p>
                  <p className="text-xs italic text-brand/40">{pub.journal}</p>
                </div>
                
                <div className="mt-3 flex items-center justify-between md:mt-0 md:shrink-0 md:flex-col md:items-end md:gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{pub.year}</Badge>
                    {pub.citations > 0 && (
                      <span className="text-xs font-bold text-action">{pub.citations} cites</span>
                    )}
                  </div>
                  <ArrowUpRight className="hidden size-4 text-brand/20 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-action md:block" />
                </div>
              </div>
            </a>
          ))
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="flex size-10 items-center justify-center rounded-lg border border-brand/10 bg-surface text-brand transition-colors hover:bg-brand/5 disabled:pointer-events-none disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="size-5" />
          </button>
          
          <span className="text-sm font-medium text-brand/60">
            Page {currentPage} of {totalPages}
          </span>
          
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="flex size-10 items-center justify-center rounded-lg border border-brand/10 bg-surface text-brand transition-colors hover:bg-brand/5 disabled:pointer-events-none disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
};
