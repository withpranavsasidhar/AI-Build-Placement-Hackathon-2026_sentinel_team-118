'use client';

import * as React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { ChartWrapper } from './chart-wrapper';

export interface SentinelDonutChartProps {
  data: { name: string; value: number; color?: string }[];
  height?: number;
  title?: string;
  description?: string;
  innerLabel?: string;
  innerValue?: string | number;
  className?: string;
}

export function SentinelDonutChart({
  data,
  height = 300,
  title,
  description,
  innerLabel,
  innerValue,
  className,
}: SentinelDonutChartProps) {
  return (
    <ChartWrapper title={title} description={description} height={height} className={className}>
      <div className="relative h-full w-full">
        {(innerLabel || innerValue !== undefined) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {innerValue !== undefined && (
              <span className="text-3xl font-bold text-foreground">{innerValue}</span>
            )}
            {innerLabel && (
              <span className="text-sm text-muted-foreground">{innerLabel}</span>
            )}
          </div>
        )}
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="80%"
            paddingAngle={2}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color || `var(--chart-${(index % 5) + 1})`} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '0.5rem', color: 'hsl(var(--foreground))' }}
            itemStyle={{ color: 'hsl(var(--foreground))' }}
          />
        </PieChart>
      </div>
    </ChartWrapper>
  );
}
