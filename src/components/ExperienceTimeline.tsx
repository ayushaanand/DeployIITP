"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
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
  return (
    <Section className="w-full" variant="alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <Heading className="mb-3 text-3xl md:text-4xl">Professional Experience</Heading>
          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-action" />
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

          {experienceData.timeline.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative mb-8 flex gap-8 pl-14"
            >
              {/* Hollow ring dot */}
              <div className="absolute left-5 top-2 size-4 -translate-x-1/2 rounded-full bg-surface ring-2 ring-action ring-offset-2 ring-offset-surface" />

              {/* Card content */}
              <Card className="flex-1 p-5">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Heading as="h3" className="text-lg">{item.role}</Heading>
                    <p className="text-sm font-medium text-brand/60">{item.institution}</p>
                  </div>
                  <Badge variant="action">{item.year}</Badge>
                </div>
                <Text className="text-sm">{item.description}</Text>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};
