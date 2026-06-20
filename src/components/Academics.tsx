"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import academicsData from '@/data/academics.json';
import researchData from '@/data/research.json';

type Tab = 'courses' | 'students' | 'awards' | 'memberships' | 'mentorship';

const TABS: { id: Tab; label: string }[] = [
  { id: 'courses', label: 'Courses Taught' },
  { id: 'students', label: 'PhD Students' },
  { id: 'awards', label: 'Awards & Honours' },
  { id: 'memberships', label: 'Memberships' },
  { id: 'mentorship', label: 'Startup & Mentorship' },
];

export const Academics = () => {
  const [activeTab, setActiveTab] = useState<Tab>('courses');

  return (
    <Section id="academics" variant="alt" className="w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-12 text-center">
          <span className="label-eyebrow">DEPARTMENT OF PHYSICS</span>
          <Heading className="mb-6 text-3xl md:text-4xl">Academics & Mentorship</Heading>
          <div className="gold-rule mx-auto mb-8 w-1/2 max-w-xs" />
          <Text className="mx-auto max-w-2xl">
            Course structures, current doctoral candidates, and recognized achievements in the field of condensed matter physics.
          </Text>
        </div>

        {/* Tab bar */}
        {/* Animated Tab Bar */}
        <div className="mb-8 flex gap-1 overflow-x-auto scrollbar-hide rounded-xl border border-brand/10 bg-surface/80 p-1 shadow-sm">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-10 flex-1 whitespace-nowrap rounded-lg px-4 text-sm font-semibold transition-colors focus:outline-none ${
                  isActive ? 'text-brand' : 'text-brand/50 hover:bg-brand/5 hover:text-brand/80'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="academics-tab"
                    className="absolute inset-0 rounded-lg bg-surface shadow-sm ring-1 ring-brand/5"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >

            {/* COURSES TAB */}
            {activeTab === 'courses' && (
              <div className="space-y-8">
                {/* IIT Patna */}
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <Badge variant="brand">IIT Patna</Badge>
                    <div className="flex-1 border-t border-brand/10" />
                  </div>
                  <div className="overflow-hidden rounded-xl border border-brand/10 bg-surface/80 shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-brand/3 border-b border-brand/10 text-left">
                          <th className="px-5 py-3.5 font-bold tracking-tight text-brand/80">Course Title</th>
                          <th className="px-5 py-3.5 font-bold tracking-tight text-brand/80">Program Level</th>
                        </tr>
                      </thead>
                      <tbody>
                        {academicsData.iitPatna.map((course, idx) => (
                          <tr key={idx} className="border-b border-brand/5 last:border-0">
                            <td className="px-5 py-4 font-semibold text-brand">{course.course}</td>
                            <td className="px-5 py-4">
                              <Badge variant="outline">{course.level}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* IIT Kharagpur */}
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <Badge variant="brand">IIT Kharagpur</Badge>
                    <div className="flex-1 border-t border-brand/10" />
                  </div>
                  <div className="overflow-hidden rounded-xl border border-brand/10 bg-surface/80 shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-brand/3 border-b border-brand/10 text-left">
                          <th className="px-5 py-3.5 font-bold tracking-tight text-brand/80">Course Title</th>
                          <th className="px-5 py-3.5 font-bold tracking-tight text-brand/80">Program Level</th>
                        </tr>
                      </thead>
                      <tbody>
                        {academicsData.iitKharagpur.map((course, idx) => (
                          <tr key={idx} className="border-b border-brand/5 last:border-0">
                            <td className="px-5 py-4 font-semibold text-brand">{course.course}</td>
                            <td className="px-5 py-4">
                              <Badge variant="outline">{course.level}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* PHD STUDENTS TAB */}
            {activeTab === 'students' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {researchData.students.map((student, idx) => (
                  <Card key={idx} className="flex flex-col gap-2 p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-action/40">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold leading-snug text-brand">{student.name}</p>
                      <Badge variant={student.status === 'Ongoing' ? 'action' : 'secondary'}>
                        {student.status}
                      </Badge>
                    </div>
                    <p className="text-sm italic leading-snug text-brand/65">{student.topic}</p>
                    <p className="mt-auto text-xs text-brand/40">Enrolled: {student.year}</p>
                  </Card>
                ))}
              </div>
            )}

            {/* AWARDS TAB */}
            {activeTab === 'awards' && (
              <div className="space-y-4">
                {academicsData.awards.map((award, idx) => (
                  <div key={idx} className="flex items-start gap-4 rounded-xl border border-brand/10 bg-surface/80 p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-action/40">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-prestige/10">
                      <Trophy className="size-5 text-prestige" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-brand">{award.title}</p>
                      <p className="text-sm text-brand/60">{award.body}</p>
                    </div>
                    <Badge variant="outline" className="border-prestige/30 text-prestige">{award.year}</Badge>
                  </div>
                ))}
                
                {/* Awards Photo Gallery */}
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-prestige/20 shadow-sm">
                    <img src="/images/gallery/Academic activities at IITP.jpeg" alt="Academic activities at IITP" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-prestige/20 to-transparent" />
                  </div>
                  <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-prestige/20 shadow-sm">
                    <img src="/images/gallery/Academic activities at IITP 2.jpeg" alt="Academic activities at IITP" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-prestige/20 to-transparent" />
                  </div>
                </div>
              </div>
            )}

            {/* MEMBERSHIPS TAB */}
            {activeTab === 'memberships' && (
              <div>
                <Text className="mb-6 text-brand/70">Professional affiliations and society memberships:</Text>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {academicsData.memberships.map((m, idx) => (
                    <div key={idx} className="flex h-full flex-col items-center justify-center gap-4 rounded-xl border-y border-r border-l-4 border-brand/10 border-l-society bg-surface/80 p-5 text-center shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-action/40">
                      {m.logo && (
                        <div className="flex h-20 w-full items-center justify-center p-2">
                          <img src={m.logo} alt={m.name} className="max-h-full max-w-full object-contain drop-shadow-sm" />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold leading-tight text-brand">{m.name}</p>
                        {m.type && <p className="mt-2 text-xs font-bold uppercase tracking-widest text-society/80">{m.type}</p>}
                      </div>
                    </div>
                  ))}
                </div>

                <Text className="mt-12 mb-6 text-brand/70">Journal Editorial Boards:</Text>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {academicsData.editorialBoards.map((eb, idx) => (
                    <div key={idx} className="flex items-center gap-4 rounded-xl border border-brand/10 bg-surface/80 p-4 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-action/40">
                      {eb.logo && (
                        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-brand/10 bg-white">
                          <img src={eb.logo} alt={eb.journal} className="h-full w-full object-cover" />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold leading-tight text-brand">{eb.journal}</p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-action">{eb.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MENTORSHIP TAB */}
            {activeTab === 'mentorship' && academicsData.mentorship && (
              <div className="space-y-8">
                {/* Startup Card */}
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <h3 className="text-xl font-bold tracking-tight text-brand">Incubated Startup</h3>
                    <div className="flex-1 border-t border-brand/10" />
                  </div>
                  
                  <div className="relative overflow-hidden rounded-xl bg-brand text-surface shadow-md">
                    {/* Background Image with Dark Overlay */}
                    <div className="absolute inset-0">
                      <img src="/images/gallery/PPTPL Team.png" alt="PPTPL Team" className="h-full w-full object-cover" />
                      {/* Gradient from left (dark for text readability) to right (transparent for photo visibility) */}
                      <div className="absolute inset-0 bg-brand mix-blend-multiply opacity-40" />
                      <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/80 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-t from-venture/60 via-transparent to-transparent" />
                    </div>
                    
                    <div className="relative z-10 p-6 md:p-8">
                      <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                        <div>
                          <h4 className="text-2xl font-bold text-white">{academicsData.mentorship.startupName}</h4>
                          <p className="font-medium text-venture opacity-90 brightness-150">{academicsData.mentorship.incubation}</p>
                        </div>
                        <a 
                          href={academicsData.mentorship.brochureUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-brand shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md"
                        >
                          View Brochure
                        </a>
                      </div>
                      <p className="max-w-2xl text-base leading-relaxed text-surface opacity-80">{academicsData.mentorship.description}</p>
                    </div>
                  </div>
                </div>

                {/* Consultancies & Visits Grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="mb-4 text-lg font-bold tracking-tight text-brand">Industrial Consultancies</h3>
                    <div className="space-y-3">
                      {academicsData.mentorship.consultancies.map((c, idx) => (
                        <div key={idx} className="relative overflow-hidden flex items-start gap-4 rounded-lg border border-brand/10 bg-surface/80 p-4 shadow-sm">
                          {c.logo && (
                            <div className="pointer-events-none absolute -bottom-4 -right-4 opacity-10">
                              <img src={c.logo} alt={c.client} className="size-24 object-contain grayscale" />
                            </div>
                          )}
                          <div className="relative z-10 flex-1">
                            <p className="mb-2 text-sm font-semibold text-brand">{c.client}</p>
                            <p className="text-xs leading-relaxed text-brand/60">{c.title}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-4 text-lg font-bold tracking-tight text-brand">Industrial Visits</h3>
                    <div className="space-y-3">
                      {academicsData.mentorship.visits.map((v, idx) => (
                        <div key={idx} className="relative overflow-hidden rounded-lg border border-brand/10 bg-surface/80 p-4 text-center shadow-sm">
                          {v.logo && (
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-5">
                              <img src={v.logo} alt={v.company} className="size-24 object-contain grayscale" />
                            </div>
                          )}
                          <div className="relative z-10">
                            <p className="mb-1 text-sm font-bold text-brand">{v.company}</p>
                            <Badge variant="outline" className="mt-2 text-xs">{v.collaborator}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
};
