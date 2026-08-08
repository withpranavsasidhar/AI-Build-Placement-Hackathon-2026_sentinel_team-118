'use client';

import { motion } from 'framer-motion';
import { Clock, Image as ImageIcon, FileText, Brain, Eye, User, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const mockTimeline = [
  { id: 1, type: 'image', title: 'Product Image Uploaded', time: '2 hours ago', user: 'System', status: 'complete' },
  { id: 2, type: 'ai', title: 'AI Analysis Complete', time: '2 hours ago', user: 'AI System', status: 'complete' },
  { id: 3, type: 'ocr', title: 'OCR Text Extracted', time: '2 hours ago', user: 'AI System', status: 'complete' },
  { id: 4, type: 'logo', title: 'Logo Detection', time: '1 hour ago', user: 'AI System', status: 'complete' },
  { id: 5, type: 'investigator', title: 'Investigator Assigned', time: '1 hour ago', user: 'Admin', status: 'complete' },
  { id: 6, type: 'review', title: 'Case Review Started', time: '30 min ago', user: 'John Doe', status: 'in-progress' },
];

const typeConfig: Record<string, any> = {
  image: { icon: ImageIcon, color: 'text-primary', bg: 'bg-primary/10' },
  ai: { icon: Brain, color: 'text-warning', bg: 'bg-warning/10' },
  ocr: { icon: FileText, color: 'text-success', bg: 'bg-success/10' },
  logo: { icon: Eye, color: 'text-destructive', bg: 'bg-destructive/10' },
  investigator: { icon: User, color: 'text-primary', bg: 'bg-primary/10' },
  review: { icon: Clock, color: 'text-muted-foreground', bg: 'bg-muted' },
};

export function EvidenceTimeline() {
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
            <h2 className="text-lg font-semibold">Evidence Timeline</h2>
            <p className="text-sm text-muted-foreground">Investigation activity and evidence collection</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {mockTimeline.map((item, index) => {
            const config = typeConfig[item.type];
            const Icon = config.icon;
            const isExpanded = expandedItems.has(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 pb-6 border-l-2 border-border/30 last:border-0"
              >
                <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-primary -translate-x-[5px] border-2 border-background" />
                <div className="p-3 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={cn("p-1.5 rounded-lg", config.bg)}>
                        <Icon className={cn("h-3 w-3", config.color)} />
                      </div>
                      <span className="text-sm font-medium">{item.title}</span>
                    </div>
                    <Badge className={cn("text-xs", item.status === 'complete' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning')}>
                      {item.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{item.user}</span>
                    <span>•</span>
                    <span>{item.time}</span>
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
