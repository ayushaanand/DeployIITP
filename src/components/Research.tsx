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
          <p className="mb-2 text-xs font-medium uppercase tracking-widest2 text-brand/40">
            Physics Research Lab · {profileData.institution}
          </p>
          <Heading className="mb-3 text-3xl md:text-4xl">Research Areas & Facilities</Heading>
          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-action" />
          <Text className="mx-auto max-w-2xl">
            Experimental condensed matter physics spanning energy materials, solid-state ionics, and nanoscale device fabrication.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

          {/* Left: Research themes */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <h3 className="text-xl font-bold tracking-tight text-brand">Research Themes</h3>
              <div className="flex-1 border-t border-brand/10" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profileData.researchAreas.map((area) => {
                const Icon = iconMap[area.icon as string] ?? Atom;
                return (
                  <Card key={area.title} className="flex flex-col gap-2 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-action/15">
                        <Icon className="size-4 text-action" />
                      </div>
                      <p className="text-sm font-bold leading-snug text-brand">{area.title}</p>
                    </div>
                    <p className="text-xs leading-relaxed text-brand/55">{area.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Right: Lab equipment */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <h3 className="text-xl font-bold tracking-tight text-brand">Laboratory Equipment</h3>
              <div className="flex-1 border-t border-brand/10" />
            </div>
            <div className="space-y-3">
              {researchData.equipment.map((item, idx) => {
                let statusColor = "text-green-500";
                let statusBg = "text-green-600";
                let StatusIcon = CheckCircle2;
                
                if (item.status === "Under Maintenance") {
                  statusColor = "text-amber-500";
                  statusBg = "text-amber-600";
                  StatusIcon = Wrench;
                } else if (item.status === "Calibration Required") {
                  statusColor = "text-blue-500";
                  statusBg = "text-blue-600";
                  StatusIcon = AlertCircle;
                } else if (item.status === "Upgrade in Progress") {
                  statusColor = "text-purple-500";
                  statusBg = "text-purple-600";
                  StatusIcon = RefreshCw;
                }

                return (
                  <div key={idx} className="flex items-center justify-between rounded-card border border-brand/10 bg-surface/80 px-5 py-4 shadow-card">
                    <div>
                      <p className="text-sm font-semibold text-brand">{item.name}</p>
                      <p className="text-xs text-brand/50">{item.lab}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <StatusIcon className={`size-3.5 ${statusColor}`} />
                      <span className={`text-xs font-medium ${statusBg}`}>{item.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Funding note */}
            <div className="mt-6 rounded-card border border-action/20 bg-action/5 p-4">
              <p className="text-xs leading-relaxed text-brand/60">
                <span className="font-semibold text-brand">Funding:</span> Research supported by DST-SERB, MNRE, and DST-CSRI grants from the Govt. of India. Facilities are available to collaborating research groups.
              </p>
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
};
