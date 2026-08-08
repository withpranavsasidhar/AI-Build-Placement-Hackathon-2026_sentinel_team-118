'use client';

import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, LineChart, Line } from 'recharts';

const trustData = [
  { name: 'Trusted', value: 78, color: '#22c55e' },
  { name: 'Moderate', value: 15, color: '#eab308' },
  { name: 'Suspicious', value: 5, color: '#ef4444' },
  { name: 'Critical', value: 2, color: '#dc2626' },
];

const weeklyData = [
  { day: 'Mon', investigations: 12, resolved: 8 },
  { day: 'Tue', investigations: 15, resolved: 12 },
  { day: 'Wed', investigations: 18, resolved: 14 },
  { day: 'Thu', investigations: 14, resolved: 11 },
  { day: 'Fri', investigations: 20, resolved: 16 },
  { day: 'Sat', investigations: 8, resolved: 6 },
  { day: 'Sun', investigations: 6, resolved: 5 },
];

const riskCategories = [
  { name: 'Counterfeit', value: 45 },
  { name: 'Fraud', value: 32 },
  { name: 'Fake Reviews', value: 28 },
  { name: 'Behavior', value: 18 },
  { name: 'Payment', value: 12 },
];

export function MarketplaceHealth() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Marketplace Health</h2>
              <p className="text-sm text-muted-foreground">Trust distribution & trends</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">7D</Button>
            <Button variant="outline" size="sm">30D</Button>
            <Button variant="outline" size="sm">90D</Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trust Distribution */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PieChart className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-medium">Trust Distribution</h3>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={trustData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {trustData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {trustData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Activity */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-medium">Weekly Activity</h3>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip />
                  <Line type="monotone" dataKey="investigations" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-4 mt-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">Investigations</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span className="text-muted-foreground">Resolved</span>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Categories */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-medium">Risk Categories</h3>
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskCategories} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#6b7280" fontSize={12} width={80} />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}