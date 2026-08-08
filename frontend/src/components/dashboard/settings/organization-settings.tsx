'use client';

import { motion } from 'framer-motion';
import { Building2, Users, Store, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export function OrganizationSettings() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Organization Details</h2>
          <p className="text-sm text-muted-foreground">Manage your organization information</p>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <Label>Organization Name</Label>
            <Input defaultValue="Flipkart Trust & Safety" className="mt-2" />
          </div>

          <div>
            <Label>Organization ID</Label>
            <Input defaultValue="ORG-2024-001" disabled className="mt-2" />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea defaultValue="Enterprise Trust Intelligence Platform for marketplace safety" className="mt-2" />
          </div>

          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </div>
      </div>

      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-lg font-semibold">Departments</h2>
          <p className="text-sm text-muted-foreground">Manage organizational departments</p>
        </div>

        <div className="p-6 space-y-3">
          {['Trust & Safety', 'Fraud Prevention', 'Investigations', 'Compliance'].map((dept, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{dept}</span>
              </div>
              <Button variant="ghost" size="sm">Edit</Button>
            </div>
          ))}
          <Button variant="outline" className="w-full">Add Department</Button>
        </div>
      </div>
    </div>
  );
}
