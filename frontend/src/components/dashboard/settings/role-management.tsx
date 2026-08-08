'use client';

import { motion } from 'framer-motion';
import { Users, Shield, Eye, Edit } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const roles = [
  { name: 'Administrator', description: 'Full access to all features', members: 3, permissions: ['All'] },
  { name: 'Investigator', description: 'Manage investigations and cases', members: 12, permissions: ['Investigations', 'Evidence', 'Decisions'] },
  { name: 'Analyst', description: 'View analytics and reports', members: 8, permissions: ['Analytics', 'Reports'] },
  { name: 'Viewer', description: 'Read-only access', members: 25, permissions: ['View Only'] },
];

export function RoleManagement() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Roles & Permissions</h2>
              <p className="text-sm text-muted-foreground">Manage user roles and access control</p>
            </div>
            <Button>
              <Users className="h-4 w-4 mr-2" />
              Add Role
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-3">
          {roles.map((role, index) => (
            <div key={index} className="p-4 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm font-medium">{role.name}</div>
                    <div className="text-xs text-muted-foreground">{role.description}</div>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {role.permissions.map((perm, i) => (
                    <Badge key={i} className="text-xs bg-primary/10 text-primary">{perm}</Badge>
                  ))}
                </div>
                <div className="text-xs text-muted-foreground">{role.members} members</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
