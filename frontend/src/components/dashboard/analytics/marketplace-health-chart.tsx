'use client';

import { motion } from 'framer-motion';
import { Store } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { marketplace: 'Flipkart', health: 87, trust: 76 },
  { marketplace: 'Amazon', health: 92, trust: 84 },
  { marketplace: 'Myntra', health: 78, trust: 71 },
  { marketplace: 'Others', health: 82, trust: 79 },
];

export function MarketplaceHealthChart() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Store className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Marketplace Health</h2>
            <p className="text-sm text-muted-foreground">Health scores by marketplace</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
            <XAxis dataKey="marketplace" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Legend />
            <Bar dataKey="health" fill="hsl(var(--success))" name="Health Score" />
            <Bar dataKey="trust" fill="hsl(var(--primary))" name="Trust Score" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
