'use client';

import { motion } from 'framer-motion';
import { Palette, Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function AppearanceSettings() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Theme</h2>
          <p className="text-sm text-muted-foreground">Customize your interface appearance</p>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <Label>Color Theme</Label>
            <Select defaultValue="dark">
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Accent Color</Label>
            <div className="flex gap-2 mt-2">
              {['primary', 'blue', 'green', 'purple'].map((color) => (
                <button
                  key={color}
                  className={cn(
                    "w-8 h-8 rounded-full border-2",
                    color === 'primary' ? "border-primary" : "border-border/50"
                  )}
                  style={{ backgroundColor: color === 'primary' ? 'hsl(var(--primary))' : color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Layout</h2>
          <p className="text-sm text-muted-foreground">Interface layout preferences</p>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Compact Mode</Label>
              <p className="text-xs text-muted-foreground">Reduce spacing for more content</p>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Sidebar Collapsed</Label>
              <p className="text-xs text-muted-foreground">Collapse sidebar by default</p>
            </div>
            <Switch />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button>Save Preferences</Button>
      </div>
    </div>
  );
}
