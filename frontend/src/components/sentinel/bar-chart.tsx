'use client';

import * as React from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ChartWrapper } from './chart-wrapper';

export interface SentinelBarChartProps {
  data: Record<string, any>[];
  dataKeys: { key: string; label: string; color?: string }[];
  xAxisKey: string;
  height?: number;
  title?: string;
  description?: string;
  className?: string;
  layout?: 'vertical' | 'horizontal';
}

export function SentinelBarChart({
  data,
  dataKeys,
  xAxisKey,
  height = 300,
  title,
  description,
  className,
  layout = 'horizontal',
}: SentinelBarChartProps) {
  return (
    <ChartWrapper title={title} description={description} height={height} className={className}>
      <RechartsBarChart data={data} layout={layout} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={layout === 'vertical'} horizontal={layout === 'horizontal'} stroke="hsl(var(--border))" />
        {layout === 'horizontal' ? (
          <>
            <XAxis dataKey={xAxisKey} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
          </>
        ) : (
          <>
            <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey={xAxisKey} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
          </>
        )}
        <Tooltip
          cursor={{ fill: 'hsl(var(--muted)/0.5)' }}
          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '0.5rem', color: 'hsl(var(--foreground))' }}
        />
        <Legend wrapperStyle={{ paddingTop: '20px' }} />
        {dataKeys.map((dk, idx) => (
          <Bar
            key={dk.key}
            dataKey={dk.key}
            name={dk.label}
            fill={dk.color || `var(--chart-${(idx % 5) + 1})`}
            radius={layout === 'horizontal' ? [4, 4, 0, 0] : [0, 4, 4, 0]}
          />
        ))}
      </RechartsBarChart>
    </ChartWrapper>
  );
}
