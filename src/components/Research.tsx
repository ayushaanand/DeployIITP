import React from 'react';
import { Zap, Sun, Layers, Battery, Cpu, Radio, Atom, FlaskConical, Car, CheckCircle2, Wrench, AlertCircle, RefreshCw, LucideIcon } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import researchData from '@/data/research.json';
import profileData from '@/data/profile.json';

const iconMap: Record<string, LucideIcon> = {
  Zap, Sun, Battery, Cpu, Atom, Layers, Radio, FlaskConical, Car
};

export const Research = () => {
  return (
    <Section className="w-full" spacing="lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-12 text-center">
          <span className="label-eyebrow">RESEARCH AREAS</span>
          <Heading className="mb-6 text-3xl md:text-4xl">Research Areas & Facilities</Heading>
          <div className="gold-rule mx-auto mb-8 w-1/2 max-w-xs" />
          <Text className="mx-auto max-w-2xl">
            Experimental condensed matter physics spanning energy materials, solid-state ionics, and nanoscale device fabrication.
          </Text>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex items-center gap-3">
            <h3 className="text-2xl font-bold tracking-tight text-brand">Research Themes</h3>
            <div className="flex-1 border-t border-brand/10" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileData.researchAreas.map((area) => {
              const Icon = iconMap[area.icon as string] ?? Atom;
              return (
                <Card key={area.title} className="flex flex-col gap-2 p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-action/40">
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-action/15">
                      <Icon className="size-5 text-action" />
                    </div>
                    <p className="text-sm font-bold leading-snug text-brand">{area.title}</p>
                  </div>
                  <p className="text-xs leading-relaxed text-brand/60">{area.description}</p>
                </Card>
              );
            })}
          </div>

          {/* Funding note moved below themes */}
          <div className="mt-12 rounded-card border border-action/20 bg-action/5 p-5 text-center">
            <p className="text-sm leading-relaxed text-brand/70">
              <span className="font-semibold text-brand">Funding:</span> Research supported by DST-SERB, MNRE, and DST-CSRI grants from the Govt. of India.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};
