'use client';

import { motion } from 'framer-motion';
import { User, Briefcase, Target, Award, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export function PersonalInformation() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Personal Information</h2>
        <p className="text-sm text-muted-foreground">Update your personal details</p>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <Label>Full Name</Label>
          <Input defaultValue="John Doe" className="mt-2" />
        </div>

        <div>
          <Label>Bio</Label>
          <Textarea defaultValue="Senior Trust & Safety investigator with 5+ years of experience in counterfeit detection and fraud prevention." className="mt-2" />
        </div>

        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
