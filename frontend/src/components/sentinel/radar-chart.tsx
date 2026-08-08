'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';

interface SentinelRadarChartProps {
  data: { subject: string; value: number; fullMark?: number }[];
  height?: number;
  title?: string;
  description?: string;
  color?: string;
  className?: string;
}

export function SentinelRadarChart({
  data,
  height = 300,
  title,
  description,
  color = 'hsl(var(--primary))',
  className
}: SentinelRadarChartProps) {
  
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card text-card-foreground border rounded-lg shadow-sm p-3 space-y-1.5 text-sm">
          <p className="font-medium text-foreground">{payload[0].payload.subject}</p>
          <div className="flex items-center gap-2">
            <span 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: color }}
            />
            <span className="font-medium">{payload[0].value}</span>
            {payload[0].payload.fullMark && (
              <span className="text-muted-foreground">/ {payload[0].payload.fullMark}</span>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={cn("flex flex-col space-y-4", className)}>
      {(title || description) && (
        <div className="space-y-1">
          {title && <h4 className="font-semibold">{title}</h4>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}
      
      <div style={{ height }} className="w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
            />
            <PolarRadiusAxis 
              angle={30} 
              domain={[0, Math.max(...data.map(d => d.fullMark || d.value || 100))]} 
              tick={false}
              axisLine={false}
            />
            <Radar
              name="Score"
              dataKey="value"
              stroke={color}
              fill={color}
              fillOpacity={0.4}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
