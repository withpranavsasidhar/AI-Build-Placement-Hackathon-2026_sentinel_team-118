'use client';

import { motion } from 'framer-motion';
import { Shield, Smartphone, Lock, History } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Two-Factor Authentication</h2>
          <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <Label>Enable 2FA</Label>
              <p className="text-xs text-muted-foreground">Require verification for login</p>
            </div>
            <Switch />
          </div>
        </div>
      </div>

      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Active Devices</h2>
          <p className="text-sm text-muted-foreground">Manage devices with access to your account</p>
        </div>

        <div className="p-6 space-y-3">
          {[
            { device: 'Chrome on Windows', location: 'San Francisco, CA', lastActive: '2 minutes ago' },
            { device: 'Safari on iPhone', location: 'New York, NY', lastActive: '1 hour ago' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-center gap-3">
                <Smartphone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium">{item.device}</div>
                  <div className="text-xs text-muted-foreground">{item.location}</div>
                </div>
              </div>
              <Button variant="ghost" size="sm">Revoke</Button>
            </div>
          ))}
        </div>
      </div>

      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Password</h2>
          <p className="text-sm text-muted-foreground">Update your password</p>
        </div>

        <div className="p-6">
          <Button variant="outline">Change Password</Button>
        </div>
      </div>
    </div>
  );
}
