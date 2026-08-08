'use client';

import { motion } from 'framer-motion';
import { Settings, Bell, Palette, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function PreferencePanel() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Quick Preferences</h2>
        <p className="text-sm text-muted-foreground">Commonly used settings</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-4 w-4 text-muted-foreground" />
            <Label>Desktop Notifications</Label>
          </div>
          <Switch />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Palette className="h-4 w-4 text-muted-foreground" />
            <Label>Auto Theme</Label>
          </div>
          <Switch />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <Label>Compact Mode</Label>
          </div>
          <Switch />
        </div>
      </div>
    </div>
  );
}
