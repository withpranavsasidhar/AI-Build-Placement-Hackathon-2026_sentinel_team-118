'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const accounts = [
  { name: 'Google', status: 'connected', icon: '🔵' },
  { name: 'Microsoft', status: 'connected', icon: '🟣' },
  { name: 'GitHub', status: 'disconnected', icon: '⬛' },
  { name: 'Slack', status: 'disconnected', icon: '💬' },
];

export function ConnectedAccounts() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Connected Accounts</h2>
        <p className="text-sm text-muted-foreground">Manage your connected accounts</p>
      </div>

      <div className="p-6 space-y-3">
        {accounts.map((account, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{account.icon}</span>
              <div>
                <div className="text-sm font-medium">{account.name}</div>
                <div className={cn(
                  "text-xs flex items-center gap-1",
                  account.status === 'connected' ? 'text-success' : 'text-muted-foreground'
                )}>
                  {account.status === 'connected' ? (
                    <>
                      <CheckCircle className="h-3 w-3" />
                      Connected
                    </>
                  ) : (
                    'Not Connected'
                  )}
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              {account.status === 'connected' ? (
                <X className="h-4 w-4 text-destructive" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
