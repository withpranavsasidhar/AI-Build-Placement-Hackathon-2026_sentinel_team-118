'use client';

import { motion } from 'framer-motion';
import { Download, FileSpreadsheet, FileText, Printer, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function ExportReports() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Download className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Export Reports</h2>
            <p className="text-sm text-muted-foreground">Generate and download analytics reports</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="h-20 flex-col gap-2">
            <FileText className="h-6 w-6" />
            <span className="text-sm">PDF Report</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <FileSpreadsheet className="h-6 w-6" />
            <span className="text-sm">Excel Export</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Download className="h-6 w-6" />
            <span className="text-sm">CSV Export</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Printer className="h-6 w-6" />
            <span className="text-sm">Print Dashboard</span>
          </Button>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">Schedule Report</div>
                <div className="text-xs text-muted-foreground">Automate report generation</div>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Configure
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
