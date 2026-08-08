'use client';

import { motion } from 'framer-motion';
import { Shield, Smartphone, Clock, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function SecurityOverview() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Security Overview</h2>
        <p className="text-sm text-muted-foreground">Account security status</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-xs text-muted-foreground">Password Status</div>
              <div className="text-sm font-medium">Strong</div>
            </div>
          </div>
          <Badge className="bg-success/10 text-success">Secure</Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Smartphone className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-xs text-muted-foreground">2FA Status</div>
              <div className="text-sm font-medium">Enabled</div>
            </div>
          </div>
          <Badge className="bg-success/10 text-success">Active</Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-xs text-muted-foreground">Last Password Change</div>
              <div className="text-sm font-medium">30 days ago</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-xs text-muted-foreground">Security Score</div>
              <div className="text-sm font-medium">92/100</div>
            </div>
          </div>
          <Badge className="bg-success/10 text-success">Excellent</Badge>
        </div>

        <Button variant="outline" className="w-full mt-4">
          Update Security Settings
        </Button>
      </div>
    </div>
  );
}
