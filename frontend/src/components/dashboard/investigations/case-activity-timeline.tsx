'use client';

import { motion } from 'framer-motion';
import { Clock, MessageSquare, User, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const mockActivity = [
  { id: 1, type: 'note', user: 'John Doe', time: '30 min ago', content: 'Added initial investigation notes' },
  { id: 2, type: 'decision', user: 'System', time: '1 hour ago', content: 'AI recommendation updated' },
  { id: 3, type: 'evidence', user: 'AI System', time: '2 hours ago', content: 'New evidence collected' },
  { id: 4, type: 'assignment', user: 'Admin', time: '2 hours ago', content: 'Case assigned to John Doe' },
];

export function CaseActivityTimeline() {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());

  const toggleExpand = (id: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Case Activity</h2>
            <p className="text-sm text-muted-foreground">Recent case updates and actions</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {mockActivity.map((item, index) => {
            const isExpanded = expandedItems.has(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-6 pb-4 border-l-2 border-border/30 last:border-0"
              >
                <div className="absolute left-0 top-0 w-2 h-2 rounded-full bg-primary -translate-x-[4px] border-2 border-background" />
                <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{item.content}</span>
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>{item.user}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
