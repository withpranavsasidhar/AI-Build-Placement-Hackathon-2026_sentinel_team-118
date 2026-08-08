'use client';

import { motion } from 'framer-motion';
import { Briefcase, Target, Award, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function ProfessionalInformation() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Professional Information</h2>
        <p className="text-sm text-muted-foreground">Work details and performance metrics</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Briefcase className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Department</div>
            <div className="text-sm font-medium">Trust & Safety</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Target className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Designation</div>
            <div className="text-sm font-medium">Senior Investigator</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Award className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Assigned Cases</div>
            <div className="text-sm font-medium">23 Active</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Star className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">Completed Investigations</div>
            <div className="text-sm font-medium">156 This Year</div>
          </div>
        </div>

        <div>
          <div className="text-xs text-muted-foreground mb-2">Skills</div>
          <div className="flex flex-wrap gap-2">
            <Badge className="text-xs bg-primary/10 text-primary">Fraud Detection</Badge>
            <Badge className="text-xs bg-primary/10 text-primary">Counterfeit Analysis</Badge>
            <Badge className="text-xs bg-primary/10 text-primary">Risk Assessment</Badge>
            <Badge className="text-xs bg-primary/10 text-primary">AI Investigation</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
