'use client';

import { motion } from 'framer-motion';
import { Bell, Mail, Smartphone, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function NotificationPreferences() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Notification Preferences</h2>
        <p className="text-sm text-muted-foreground">Configure your notification settings</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <div>
              <Label>Email Notifications</Label>
              <p className="text-xs text-muted-foreground">Receive email updates</p>
            </div>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Smartphone className="h-4 w-4 text-muted-foreground" />
            <div>
              <Label>Push Notifications</Label>
              <p className="text-xs text-muted-foreground">Mobile push alerts</p>
            </div>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
            <div>
              <Label>Security Alerts</Label>
              <p className="text-xs text-muted-foreground">Security event notifications</p>
            </div>
          </div>
          <Switch defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-4 w-4 text-muted-foreground" />
            <div>
              <Label>Investigation Alerts</Label>
              <p className="text-xs text-muted-foreground">Case update notifications</p>
            </div>
          </div>
          <Switch />
        </div>
      </div>
    </div>
  );
}
