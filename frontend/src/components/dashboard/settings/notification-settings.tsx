'use client';

import { motion } from 'framer-motion';
import { Bell, Mail, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function NotificationSettings() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Email Notifications</h2>
          <p className="text-sm text-muted-foreground">Configure email notification preferences</p>
        </div>

        <div className="p-6 space-y-4">
          {[
            { label: 'Security Alerts', desc: 'Receive alerts for security events' },
            { label: 'Case Updates', desc: 'Notifications for case status changes' },
            { label: 'Investigation Updates', desc: 'Updates on investigation progress' },
            { label: 'AI Recommendations', desc: 'AI-powered recommendation alerts' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div>
                <Label>{item.label}</Label>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked={index < 2} />
            </div>
          ))}
        </div>
      </div>

      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Digest Frequency</h2>
          <p className="text-sm text-muted-foreground">Choose how often to receive summary digests</p>
        </div>

        <div className="p-6">
          <Select defaultValue="daily">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end">
        <Button>Save Preferences</Button>
      </div>
    </div>
  );
}
