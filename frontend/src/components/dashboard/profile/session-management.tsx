'use client';

import { motion } from 'framer-motion';
import { Monitor, Smartphone, MapPin, Clock, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const sessions = [
  { device: 'Chrome on Windows', location: 'Bangalore, India', lastActive: '2 minutes ago', current: true },
  { device: 'Safari on iPhone', location: 'Mumbai, India', lastActive: '1 hour ago', current: false },
  { device: 'Firefox on Mac', location: 'Delhi, India', lastActive: '3 days ago', current: false },
];

export function SessionManagement() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Active Sessions</h2>
        <p className="text-sm text-muted-foreground">Manage your active login sessions</p>
      </div>

      <div className="p-6 space-y-3">
        {sessions.map((session, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-lg bg-muted/30 border border-border/50"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  {session.device.includes('iPhone') ? (
                    <Smartphone className="h-4 w-4 text-primary" />
                  ) : (
                    <Monitor className="h-4 w-4 text-primary" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-medium">{session.device}</div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{session.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Clock className="h-3 w-3" />
                    <span>{session.lastActive}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {session.current && (
                  <Badge className="bg-success/10 text-success">Current</Badge>
                )}
                {!session.current && (
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <X className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
