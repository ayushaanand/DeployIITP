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

type Tab = 'courses' | 'students' | 'awards' | 'memberships';

const TABS: { id: Tab; label: string }[] = [
  { id: 'courses', label: 'Courses Taught' },
  { id: 'students', label: 'PhD Students' },
  { id: 'awards', label: 'Awards & Honours' },
  { id: 'memberships', label: 'Memberships' },
];

export const Academics = () => {
  const [activeTab, setActiveTab] = useState<Tab>('courses');

  return (
    <Section id="academics" variant="alt" className="w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-8 text-center">
          <Heading className="mb-3 text-3xl md:text-4xl">Academics & Mentorship</Heading>
          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-action" />
          <Text className="mx-auto max-w-2xl">
            Shaping the next generation of researchers through rigorous coursework and dedicated mentorship.
          </Text>
        </div>

        {/* Tab bar */}
        <div className="mb-8 flex gap-1 overflow-x-auto border-b border-brand/10 pb-0">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px min-h-touch shrink-0 border-b-2 px-5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-action text-action'
                  : 'border-transparent text-brand/55 hover:text-brand'
              }`}
            >
              {tab.label}
            </button>
          ))}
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
                  <div className="border-brand/8 overflow-hidden rounded-card border bg-surface/80">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-brand/8 bg-brand/3 border-b text-left">
                          <th className="px-5 py-3 font-semibold text-brand/70">Course</th>
                          <th className="px-5 py-3 font-semibold text-brand/70">Level</th>
                        </tr>
                      </thead>
                      <tbody>
                        {academicsData.iitPatna.map((course, idx) => (
                          <tr key={idx} className="even:bg-brand/2 border-b border-brand/5 transition-colors last:border-0 hover:bg-brand/5">
                            <td className="px-5 py-4 font-medium text-brand">{course.course}</td>
                            <td className="px-5 py-4">
                              <Badge variant="secondary">{course.level}</Badge>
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
                  <div className="border-brand/8 overflow-hidden rounded-card border bg-surface/80">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-brand/8 bg-brand/3 border-b text-left">
                          <th className="px-5 py-3 font-semibold text-brand/70">Course</th>
                          <th className="px-5 py-3 font-semibold text-brand/70">Level</th>
                        </tr>
                      </thead>
                      <tbody>
                        {academicsData.iitKharagpur.map((course, idx) => (
                          <tr key={idx} className="even:bg-brand/2 border-b border-brand/5 transition-colors last:border-0 hover:bg-brand/5">
                            <td className="px-5 py-4 font-medium text-brand">{course.course}</td>
                            <td className="px-5 py-4">
                              <Badge variant="secondary">{course.level}</Badge>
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
                  <Card key={idx} className="flex flex-col gap-2 p-5">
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
                  <div key={idx} className="border-brand/8 flex items-start gap-4 rounded-card border bg-surface/80 p-5 shadow-card">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-action/15">
                      <Trophy className="size-5 text-action" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-brand">{award.title}</p>
                      <p className="text-sm text-brand/60">{award.body}</p>
                    </div>
                    <Badge variant="action">{award.year}</Badge>
                  </div>
                ))}
              </div>
            )}

            {/* MEMBERSHIPS TAB */}
            {activeTab === 'memberships' && (
              <div>
                <Text className="mb-6">Professional affiliations and society memberships:</Text>
                <div className="flex flex-wrap gap-3">
                  {academicsData.memberships.map((m, idx) => (
                    <Badge key={idx} variant="brand" className="px-4 py-1.5 text-sm">{m}</Badge>
                  ))}
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
};
