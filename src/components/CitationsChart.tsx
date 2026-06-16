"use client";

import React, { useMemo, useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Publication } from '@/utils/getPublications';

interface Props {
  publications: Publication[];
}

export const CitationsChart = ({ publications }: Props) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const data = useMemo(() => {
    const grouped = publications.reduce((acc, pub) => {
      const year = pub.year;
      if (year === "Unknown" || year === "Unknown Year") return acc;
      if (!acc[year]) acc[year] = { year, citations: 0, publications: 0 };
      acc[year].citations += pub.citations;
      acc[year].publications += 1;
      return acc;
    }, {} as Record<string, { year: string; citations: number; publications: number }>);
    
    return Object.values(grouped).sort((a, b) => parseInt(a.year) - parseInt(b.year));
  }, [publications]);

  if (!mounted) {
    return <div className="h-72 w-full animate-pulse rounded-xl bg-brand/5" />;
  }

  return (
    <div className="flex h-72 w-full flex-col rounded-xl border border-brand/10 bg-surface/80 p-6 shadow-sm">
      <p className="mb-6 text-sm font-bold uppercase tracking-wider text-brand/60">Citations Overview</p>
      <div className="min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="year" 
              stroke="currentColor" 
              className="text-brand/40"
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              dy={10}
            />
            <YAxis 
              stroke="currentColor" 
              className="text-brand/40"
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              dx={-10}
            />
            <Tooltip 
              isAnimationActive={false}
              cursor={{ fill: 'hsl(var(--color-brand))', opacity: 0.05 }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--color-surface))', 
                borderRadius: '8px', 
                border: '1px solid hsl(var(--color-brand) / 0.1)',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              labelStyle={{ color: 'hsl(var(--color-brand))', fontWeight: 'bold', marginBottom: '4px' }}
              itemStyle={{ color: 'hsl(var(--color-brand))', fontWeight: '600' }}
            />
            <Bar dataKey="citations" name="Citations" fill="hsl(var(--color-brand))" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
