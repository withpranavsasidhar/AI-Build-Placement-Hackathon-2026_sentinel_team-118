'use client';

import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { month: 'Jan', integrity: 88, spam: 12 },
  { month: 'Feb', integrity: 90, spam: 10 },
  { month: 'Mar', integrity: 87, spam: 13 },
  { month: 'Apr', integrity: 92, spam: 8 },
  { month: 'May', integrity: 91, spam: 9 },
  { month: 'Jun', integrity: 93, spam: 7 },
];

export function ReviewIntegrityChart() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Review Integrity</h2>
            <p className="text-sm text-muted-foreground">Review authenticity trends</p>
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
            <Line type="monotone" dataKey="integrity" stroke="hsl(var(--success))" strokeWidth={2} name="Integrity Score" />
            <Line type="monotone" dataKey="spam" stroke="hsl(var(--destructive))" strokeWidth={2} name="Spam Rate" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
