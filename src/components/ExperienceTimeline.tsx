"use client";

import React, { useState } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import experienceData from '@/data/experience.json';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.22 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90, damping: 16 } }
};

export const ExperienceTimeline = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <Section className="w-full" variant="alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="label-eyebrow">CAREER TRAJECTORY</span>
          <Heading className="mb-6 text-3xl md:text-4xl">Professional Experience</Heading>
          <div className="gold-rule mx-auto mb-8 w-1/2 max-w-xs" />
          <Text className="mx-auto max-w-2xl">
            A track record of academic excellence and institutional leadership at premier Indian institutions.
          </Text>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mx-auto max-w-3xl"
        >
          {/* Gradient connector line */}
          <div className="absolute inset-y-0 left-5 w-0.5 bg-gradient-to-b from-action/50 via-brand/20 to-transparent" />

          {experienceData.timeline.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative mb-8 flex gap-8 pl-14"
              >
                {/* Hollow ring dot */}
                <div className="absolute left-5 top-2 size-4 -translate-x-1/2 rounded-full bg-surface ring-2 ring-action ring-offset-2 ring-offset-surface" />

                {/* Card content */}
                <Card 
                  className={`flex-1 cursor-pointer overflow-hidden p-5 transition-shadow hover:shadow-card-hover ${isExpanded ? 'ring-2 ring-action/20' : ''}`}
                  onClick={() => toggleExpand(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleExpand(idx);
                    }
                  }}
                >
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <Heading as="h3" className="text-lg">{item.role}</Heading>
                      <p className="text-sm font-medium text-brand/60">{item.institution}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="action">{item.year}</Badge>
                      {item.highlights && (
                        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                          <ChevronDown className="size-5 text-brand/40" />
                        </motion.div>
                      )}
                    </div>
                  </div>
                  <Text className="text-sm">{item.description}</Text>

                  {/* Expandable Highlights */}
                  {item.highlights && (
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="mt-4 border-t border-brand/10 pt-4">
                            <ul className="space-y-2 pl-4 text-sm text-brand/70">
                              {item.highlights.map((highlight, hIdx) => (
                                <li key={hIdx} className="relative before:absolute before:-left-4 before:top-2 before:size-1.5 before:rounded-full before:bg-action/50">
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
};
