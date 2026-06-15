import React from 'react';
import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';
import profileData from '@/data/profile.json';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Publications', href: '/publications' },
  { name: 'Academics', href: '/academics' },
  { name: 'Research', href: '/research' },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-brand/8 bg-brand/3 border-t">

      {/* Main footer columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">

          {/* Column 1 — Identity */}
          <div>
            <p className="text-xl font-bold text-brand">{siteConfig.siteName}</p>
            <p className="mt-1 text-sm text-brand/50">{profileData.department}</p>
            <p className="text-sm text-brand/50">{profileData.institutionFull}</p>
            <p className="mt-4 text-sm leading-relaxed text-brand/60">
              Experimental condensed matter physicist specializing in energy materials, solid-state ionics, and nanoscale device fabrication.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand/40">Quick Links</p>
            <div className="flex flex-col gap-1">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block py-1 text-sm text-brand/60 transition-colors hover:text-action"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand/40">Contact</p>
            <div className="space-y-3">
              <a
                href={`mailto:${profileData.contact.email}`}
                className="flex items-center gap-2 text-sm text-brand/60 transition-colors hover:text-action"
              >
                <Mail className="size-4 shrink-0 text-action/60" />
                {profileData.contact.email}
              </a>
              <div className="flex items-start gap-2 text-sm text-brand/60">
                <MapPin className="mt-0.5 size-4 shrink-0 text-action/60" />
                <span>{profileData.contact.office}</span>
              </div>
            </div>

            {/* Academic profile links */}
            <div className="mt-6 flex gap-4">
              <a
                href={siteConfig.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand/40 transition-colors hover:text-brand/70"
              >
                Google Scholar
              </a>
              <a
                href={siteConfig.links.researchgate}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand/40 transition-colors hover:text-brand/70"
              >
                ResearchGate
              </a>
              <a
                href={siteConfig.links.scopus}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand/40 transition-colors hover:text-brand/70"
              >
                Scopus
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand/5 p-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-brand/40">
            © {currentYear} A.K. Thakur · IIT Patna
          </p>
          <p className="text-xs text-brand/25">
            Website developed for DeployIITP 2026
          </p>
        </div>
      </div>
    </footer>
  );
};
