'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Archive, Download, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function DangerZone() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-destructive/50 rounded-xl bg-destructive/5 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-destructive/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-destructive/10">
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
              <p className="text-sm text-muted-foreground">Irreversible and destructive actions</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-4 rounded-lg bg-background border border-border/50">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium mb-1">Archive Workspace</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Archive this workspace and all its data. You can restore it later.
                </p>
                <Button variant="outline" size="sm">
                  <Archive className="h-4 w-4 mr-2" />
                  Archive Workspace
                </Button>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-background border border-border/50">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium mb-1">Export Workspace Data</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Download all workspace data including investigations, reports, and settings.
                </p>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-destructive mb-1">Delete Workspace</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Permanently delete this workspace and all its data. This action cannot be undone.
                </p>
                <Button variant="destructive" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Workspace
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
