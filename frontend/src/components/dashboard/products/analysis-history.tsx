'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { History, Search, Filter, Clock, Package, AlertTriangle, CheckCircle, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const mockHistory = [
  {
    id: 'ANL-001',
    productName: 'iPhone 15 Pro Max',
    status: 'suspicious',
    date: '2 hours ago',
    trustScore: 67,
  },
  {
    id: 'ANL-002',
    productName: 'Samsung Galaxy S24',
    status: 'authentic',
    date: '5 hours ago',
    trustScore: 92,
  },
  {
    id: 'ANL-003',
    productName: 'Nike Air Max 90',
    status: 'counterfeit',
    date: '1 day ago',
    trustScore: 23,
  },
  {
    id: 'ANL-004',
    productName: 'Sony WH-1000XM5',
    status: 'authentic',
    date: '2 days ago',
    trustScore: 88,
  },
  {
    id: 'ANL-005',
    productName: 'Adidas Ultraboost',
    status: 'suspicious',
    date: '3 days ago',
    trustScore: 54,
  },
];

const statusConfig: Record<string, any> = {
  authentic: { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
  suspicious: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
  counterfeit: { icon: Shield, color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
};

export function AnalysisHistory() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = mockHistory.filter(item =>
    item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2 mb-3">
          <History className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Analysis History</h2>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search analyses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-8 text-sm"
            />
          </div>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="p-2 max-h-[600px] overflow-y-auto">
        <div className="space-y-1">
          {filteredHistory.map((item, index) => {
            const config = statusConfig[item.status];
            const Icon = config.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-3 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer border border-transparent hover:border-border/30"
              >
                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-lg", config.bg)}>
                    <Icon className={cn("h-4 w-4", config.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-medium truncate">{item.productName}</h3>
                      <Badge className={cn("text-xs", config.bg, config.border, config.color)}>
                        {item.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.id}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            item.trustScore >= 80 ? "bg-success" :
                            item.trustScore >= 50 ? "bg-warning" : "bg-destructive"
                          )}
                          style={{ width: `${item.trustScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium">{item.trustScore}%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-border/50">
        <Button variant="outline" size="sm" className="w-full">
          View All History
        </Button>
      </div>
    </div>
  );
}