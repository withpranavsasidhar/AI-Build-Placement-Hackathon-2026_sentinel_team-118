'use client';

import { motion } from 'framer-motion';
import { Key, Plus, Copy, Trash2, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const apiKeys = [
  { id: 'key_1', name: 'Production API Key', created: '2024-01-15', lastUsed: '2 hours ago' },
  { id: 'key_2', name: 'Development API Key', created: '2024-02-01', lastUsed: '1 day ago' },
];

export function APIKeysSettings() {
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const toggleKeyVisibility = (id: string) => {
    setShowKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">API Keys</h2>
              <p className="text-sm text-muted-foreground">Manage your API access keys</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Generate Key
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-3">
          {apiKeys.map((key) => (
            <div key={key.id} className="p-4 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-sm font-medium">{key.name}</div>
                  <div className="text-xs text-muted-foreground">
                    Created: {key.created} • Last used: {key.lastUsed}
                  </div>
                </div>
                <Badge className="bg-success/10 text-success">Active</Badge>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 p-2 rounded bg-background border border-border/50 font-mono text-xs">
                  {showKeys[key.id] ? 'sk_live_1234567890abcdef' : '••••••••••••••••'}
                </div>
                <Button variant="ghost" size="icon" onClick={() => toggleKeyVisibility(key.id)}>
                  {showKeys[key.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button variant="ghost" size="icon">
                  <Copy className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
        <div className="flex items-center gap-2 text-sm">
          <Key className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">API Documentation available at</span>
          <a href="#" className="text-primary hover:underline">docs.sentinel.ai</a>
        </div>
      </div>
    </div>
  );
}
