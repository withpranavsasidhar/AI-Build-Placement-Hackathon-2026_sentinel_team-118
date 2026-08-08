'use client';

import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Filter, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const reports = [
  { id: 1, name: 'Investigation Report', type: 'PDF', size: '2.4 MB', date: 'Today' },
  { id: 2, name: 'Fraud Analysis Report', type: 'Excel', size: '1.8 MB', date: 'Yesterday' },
  { id: 3, name: 'Counterfeit Detection Report', type: 'PDF', size: '3.2 MB', date: '2 days ago' },
  { id: 4, name: 'Marketplace Health Report', type: 'CSV', size: '890 KB', date: '3 days ago' },
  { id: 5, name: 'Trust Score Report', type: 'PDF', size: '1.5 MB', date: '1 week ago' },
  { id: 6, name: 'Executive Summary', type: 'PDF', size: '4.1 MB', date: '1 week ago' },
];

export function ReportsCenter() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Reports Center</h2>
              <p className="text-sm text-muted-foreground">Generate and download analytics reports</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 rounded-lg bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <Badge className="text-xs bg-muted">{report.type}</Badge>
              </div>
              <h3 className="text-sm font-medium mb-1">{report.name}</h3>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                <span>{report.size}</span>
                <span>{report.date}</span>
              </div>
              <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">Schedule Reports</div>
                <div className="text-xs text-muted-foreground">Automate report generation</div>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Configure
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
