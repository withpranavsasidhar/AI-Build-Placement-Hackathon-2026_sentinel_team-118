'use client';

import { motion } from 'framer-motion';
import { Image as ImageIcon, Type, Tag, Fingerprint, FileText, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface EvidencePanelProps {
  evidence: {
    id: string;
    type: 'image' | 'logo' | 'text' | 'match' | 'brand' | 'metadata';
    content: string;
    confidence: number;
  }[];
}

const evidenceConfig = {
  image: { icon: ImageIcon, color: 'text-primary', bg: 'bg-primary/10' },
  logo: { icon: Tag, color: 'text-warning', bg: 'bg-warning/10' },
  text: { icon: Type, color: 'text-success', bg: 'bg-success/10' },
  match: { icon: Eye, color: 'text-destructive', bg: 'bg-destructive/10' },
  brand: { icon: Tag, color: 'text-primary', bg: 'bg-primary/10' },
  metadata: { icon: Fingerprint, color: 'text-muted-foreground', bg: 'bg-muted' },
};

export function EvidencePanel({ evidence }: EvidencePanelProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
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
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Evidence Collection</h2>
            <p className="text-sm text-muted-foreground">
              AI-collected evidence for trust assessment
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-2">
          {evidence.map((item, index) => {
            const config = evidenceConfig[item.type];
            const Icon = config.icon;
            const isExpanded = expandedItems.has(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors",
                  isExpanded && "bg-muted/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-lg", config.bg)}>
                    <Icon className={cn("h-4 w-4", config.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Badge className="text-xs capitalize">
                          {item.type}
                        </Badge>
                        <span className="text-sm font-medium line-clamp-1">
                          {item.content}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 shrink-0"
                        onClick={() => toggleExpand(item.id)}
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            item.confidence >= 80 ? "bg-success" :
                            item.confidence >= 60 ? "bg-warning" : "bg-destructive"
                          )}
                          style={{ width: `${item.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">
                        {item.confidence}%
                      </span>
                    </div>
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