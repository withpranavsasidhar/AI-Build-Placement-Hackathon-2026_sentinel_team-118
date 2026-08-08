'use client';

import * as React from 'react';
import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ChartWrapper } from './chart-wrapper';

export interface SentinelAreaChartProps {
  data: Record<string, any>[];
  dataKeys: { key: string; label: string; color?: string }[];
  xAxisKey: string;
  height?: number;
  title?: string;
  description?: string;
  className?: string;
  showGrid?: boolean;
  showLegend?: boolean;
}

export function SentinelAreaChart({
  data,
  dataKeys,
  xAxisKey,
  height = 300,
  title,
  description,
  className,
  showGrid = true,
  showLegend = true,
}: SentinelAreaChartProps) {
  return (
    <ChartWrapper title={title} description={description} height={height} className={className}>
      <RechartsAreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          {dataKeys.map((dk, idx) => {
            const color = dk.color || `var(--chart-${(idx % 5) + 1})`;
            return (
              <linearGradient key={`color-${dk.key}`} id={`color-${dk.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            );
          })}
        </defs>
        {showGrid && <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />}
        <XAxis dataKey={xAxisKey} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '0.5rem', color: 'hsl(var(--foreground))' }}
        />
        {showLegend && <Legend wrapperStyle={{ paddingTop: '20px' }} />}
        {dataKeys.map((dk, idx) => (
          <Area
            key={dk.key}
            type="monotone"
            dataKey={dk.key}
            name={dk.label}
            stroke={dk.color || `var(--chart-${(idx % 5) + 1})`}
            fillOpacity={1}
            fill={`url(#color-${dk.key})`}
          />
        ))}
      </RechartsAreaChart>
    </ChartWrapper>
  );
}
