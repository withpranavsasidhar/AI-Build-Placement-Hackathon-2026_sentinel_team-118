'use client';

import { motion } from 'framer-motion';
import { Table, Search, Filter, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const tableData = [
  { id: 'INV-001', marketplace: 'Flipkart', category: 'Electronics', risk: 87, status: 'In Progress' },
  { id: 'INV-002', marketplace: 'Amazon', category: 'Fashion', risk: 45, status: 'Resolved' },
  { id: 'INV-003', marketplace: 'Myntra', category: 'Home', risk: 23, status: 'Pending' },
  { id: 'INV-004', marketplace: 'Flipkart', category: 'Beauty', risk: 92, status: 'Escalated' },
  { id: 'INV-005', marketplace: 'Amazon', category: 'Electronics', risk: 67, status: 'In Progress' },
];

export function AnalyticsTable() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Table className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Investigation Data</h2>
              <p className="text-sm text-muted-foreground">Detailed investigation records</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search..." className="pl-10 h-9 w-64" />
            </div>
            <Button variant="outline" size="icon" className="h-9 w-9">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">ID</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Marketplace</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Category</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Risk Score</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                >
                  <td className="p-3 text-sm font-medium">{row.id}</td>
                  <td className="p-3 text-sm">{row.marketplace}</td>
                  <td className="p-3 text-sm">{row.category}</td>
                  <td className="p-3 text-sm">
                    <span className={cn(
                      "font-medium",
                      row.risk >= 80 ? 'text-destructive' : row.risk >= 50 ? 'text-warning' : 'text-success'
                    )}>
                      {row.risk}
                    </span>
                  </td>
                  <td className="p-3 text-sm">{row.status}</td>
                  <td className="p-3 text-sm">
                    <Button variant="ghost" size="sm">View</Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
