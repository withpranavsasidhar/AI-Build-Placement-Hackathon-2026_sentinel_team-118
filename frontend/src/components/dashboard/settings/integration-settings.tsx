'use client';

import { motion } from 'framer-motion';
import { Plug, Plus, CheckCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const integrations = [
  { name: 'Google Workspace', status: 'connected', icon: '🔵' },
  { name: 'Microsoft 365', status: 'connected', icon: '🟣' },
  { name: 'Slack', status: 'disconnected', icon: '💬' },
  { name: 'Webhook', status: 'disconnected', icon: '🔗' },
];

export function IntegrationSettings() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Integrations</h2>
          <p className="text-sm text-muted-foreground">Connect with external services</p>
        </div>

        <div className="p-6 space-y-3">
          {integrations.map((integration, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{integration.icon}</span>
                <div>
                  <div className="text-sm font-medium">{integration.name}</div>
                  <div className={cn(
                    "text-xs flex items-center gap-1",
                    integration.status === 'connected' ? 'text-success' : 'text-muted-foreground'
                  )}>
                    {integration.status === 'connected' ? (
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
              <Button variant="outline" size="sm">
                {integration.status === 'connected' ? 'Configure' : 'Connect'}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
