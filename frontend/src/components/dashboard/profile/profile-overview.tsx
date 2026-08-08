'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Building2, BadgeCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProfileOverview() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Profile Overview</h2>
        <p className="text-sm text-muted-foreground">Basic information and contact details</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Email</div>
            <div className="text-sm font-medium">john.doe@flipkart.com</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Phone</div>
            <div className="text-sm font-medium">+91 98765 43210</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Location</div>
            <div className="text-sm font-medium">Bangalore, India</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Timezone</div>
            <div className="text-sm font-medium">IST (UTC+5:30)</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Building2 className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Organization</div>
            <div className="text-sm font-medium">Flipkart</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <BadgeCheck className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Employee ID</div>
            <div className="text-sm font-medium">EMP-2024-001</div>
          </div>
        </div>
      </div>
    </div>
  );
}
