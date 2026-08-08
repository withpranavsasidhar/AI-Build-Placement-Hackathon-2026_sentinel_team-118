'use client';

import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { month: 'Jan', fraud: 120, detected: 95 },
  { month: 'Feb', fraud: 132, detected: 110 },
  { month: 'Mar', fraud: 145, detected: 125 },
  { month: 'Apr', fraud: 138, detected: 118 },
  { month: 'May', fraud: 156, detected: 140 },
  { month: 'Jun', fraud: 142, detected: 132 },
];

export function FraudTrendChart() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Fraud Trends</h2>
            <p className="text-sm text-muted-foreground">Monthly fraud detection patterns</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
            <XAxis dataKey="month" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="fraud" stroke="hsl(var(--destructive))" strokeWidth={2} name="Fraud Cases" />
            <Line type="monotone" dataKey="detected" stroke="hsl(var(--success))" strokeWidth={2} name="Detected" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
