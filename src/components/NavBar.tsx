"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';
import profileData from '@/data/profile.json';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Academics & Industry', href: '/academics' },
  { label: 'Research', href: '/research' },
  { label: 'Products', href: '/products' },
  { label: 'Publications', href: '/publications' },
];

export const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'border-b border-brand/10 bg-surface/95 shadow-sm backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* Logo — professor identity, not event name */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-brand">{siteConfig.siteName}</span>
            <span className="text-xs font-medium uppercase tracking-widest text-brand/45">{profileData.institution}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center space-x-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`flex min-h-touch items-center rounded-md px-3 text-sm font-medium transition-colors ${isActive ? 'text-action' : 'text-brand/60 hover:bg-brand/5 hover:text-brand'}`}
                >
                  {link.label}
                  {isActive && (
                    <span className="ml-1 inline-block size-1 rounded-full bg-action" />
                  )}
                </Link>
              );
            })}

            {/* Email icon shortcut */}
            <a
              href={`mailto:${profileData.contact.email}`}
              className="ml-2 flex min-h-touch min-w-touch items-center justify-center rounded-full text-brand/40 transition-colors hover:bg-brand/5 hover:text-action"
              aria-label="Send email"
            >
              <Mail className="size-4" />
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex min-h-touch min-w-touch items-center justify-center text-brand hover:text-action focus:outline-none"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-menu"
            role="navigation"
            aria-label="Mobile Navigation"
            className="overflow-hidden border-b border-brand/10 bg-surface backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col px-4 pb-8 pt-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    tabIndex={isOpen ? 0 : -1}
                    className={`border-b border-brand/5 py-5 text-xl font-semibold transition-colors ${isActive ? 'text-action' : 'text-brand hover:text-action'}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={`mailto:${profileData.contact.email}`}
                tabIndex={isOpen ? 0 : -1}
                className="mt-4 flex items-center gap-2 text-sm text-brand/50"
              >
                <Mail className="size-4" />
                {profileData.contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
