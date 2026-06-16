"use client";

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, TrendingUp, FileText, Mail, Microscope } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import profileData from '@/data/profile.json';

const statCards = [
  {
    icon: BookOpen,
    value: `${profileData.metrics.citations.toLocaleString()}+`,
    label: "Citations",
    animClass: "animate-float",
  },
  {
    icon: TrendingUp,
    value: profileData.metrics.hIndex,
    label: "H-Index",
    animClass: "animate-float-delay-1",
  },
  {
    icon: FileText,
    value: `${profileData.metrics.publications}+`,
    label: "Publications",
    animClass: "animate-float-delay-2",
  },
];

export const Hero = () => {
  const router = useRouter();

  return (
    <div className="hero-bg w-full">
      <Section spacing="lg" className="w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Institution attribution */}
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest3 text-brand/40">
            {profileData.institutionFull}
          </p>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

            {/* Left column — Identity & Bio */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

              <div className="mb-3 flex items-center gap-2">
                <Microscope className="size-5 text-action" />
                <span className="text-sm font-semibold uppercase tracking-wider text-action">
                  Condensed Matter Physics
                </span>
              </div>

              <Heading as="h1" className="mb-3 text-5xl lg:text-6xl xl:text-7xl">
                {profileData.name}
              </Heading>

              <div className="mb-6 space-y-1">
                <p className="text-2xl font-bold text-action">{profileData.designation}</p>
                <p className="text-base font-medium text-brand/55">
                  {profileData.department} · {profileData.institution}
                </p>
              </div>

              <Text className="mb-5 max-w-lg text-lg text-brand/70">
                {profileData.biography}
              </Text>

              {/* Research area pills */}
              <div className="mb-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {profileData.researchAreas.map((area) => (
                  <Badge key={area.title} variant="secondary">{area.title}</Badge>
                ))}
              </div>

              {/* Email link */}
              <a
                href={`mailto:${profileData.contact.email}`}
                className="mb-8 flex min-h-touch items-center gap-2 font-mono text-sm text-brand/50 transition-colors hover:text-action"
              >
                <Mail className="size-4 shrink-0" />
                {profileData.contact.email}
              </a>

              {/* CTAs */}
              <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button
                  size="lg"
                  variant="primary"
                  rightIcon={<ArrowRight />}
                  onClick={() => router.push('/publications')}
                >
                  View Publications
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => router.push('/research')}
                >
                  Research Areas
                </Button>
              </div>
            </div>

            {/* Right column — Avatar & Floating stat cards */}
            <div className="flex flex-col items-center gap-8 lg:items-end xl:items-center">
              
              {/* Abstract Physics Avatar */}
              <div className="relative flex size-56 items-center justify-center rounded-full bg-gradient-to-tr from-action to-action/20 p-0.5 shadow-2xl">
                <div className="relative flex size-full items-center justify-center rounded-full bg-surface">
                  {/* Spinning Orbital Rings */}
                  <motion.svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 size-full text-action"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                  >
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" className="opacity-20" />
                    <ellipse cx="50" cy="50" rx="45" ry="12" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-40" transform="rotate(30 50 50)" />
                    <ellipse cx="50" cy="50" rx="45" ry="12" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-40" transform="rotate(90 50 50)" />
                    <ellipse cx="50" cy="50" rx="45" ry="12" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-40" transform="rotate(150 50 50)" />
                    <circle cx="50" cy="5" r="2.5" fill="currentColor" />
                    <circle cx="89" cy="72.5" r="2" fill="currentColor" />
                    <circle cx="11" cy="72.5" r="1.5" fill="currentColor" />
                  </motion.svg>
                  
                  {/* Profile Image */}
                  <div className="relative z-10 flex size-44 items-center justify-center overflow-hidden rounded-full shadow-lg ring-4 ring-surface">
                    <Image 
                      src="/images/profile.jpg"
                      alt={profileData.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

              {/* Floating stat cards */}
              <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-4 xl:grid-cols-3">
                {statCards.map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`flex flex-col items-center rounded-card border border-brand/10 bg-surface/80 p-6 text-center shadow-card ${stat.animClass}`}
                  >
                    <stat.icon className="mb-3 size-6 text-action/70" />
                    <span className="text-5xl font-black text-action">{stat.value}</span>
                    <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-brand/50">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </Section>
    </div>
  );
};
