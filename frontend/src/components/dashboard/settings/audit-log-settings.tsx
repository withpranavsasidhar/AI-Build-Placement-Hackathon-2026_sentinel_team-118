'use client';

import { motion } from 'framer-motion';
import { Search, Filter, Clock, User, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const auditLogs = [
  { id: 1, user: 'John Doe', action: 'Updated case status', resource: 'INV-001', date: '2 hours ago', status: 'success' },
  { id: 2, user: 'System', action: 'AI recommendation generated', resource: 'INV-002', date: '3 hours ago', status: 'success' },
  { id: 3, user: 'Admin', action: 'User role changed', resource: 'USR-123', date: '1 day ago', status: 'success' },
  { id: 4, user: 'Jane Smith', action: 'API key generated', resource: 'KEY-456', date: '2 days ago', status: 'success' },
  { id: 5, user: 'System', action: 'Failed login attempt', resource: 'AUTH', date: '3 days ago', status: 'failed' },
];

export function AuditLogSettings() {
  return (
    <div className="space-y-6">
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Audit Logs</h2>
              <p className="text-sm text-muted-foreground">Track all system activities and changes</p>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search logs..." className="pl-10 h-9 w-64" />
              </div>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-3 text-xs font-medium text-muted-foreground">User</th>
                  <th className="text-left p-3 text-xs font-medium text-muted-foreground">Action</th>
                  <th className="text-left p-3 text-xs font-medium text-muted-foreground">Resource</th>
                  <th className="text-left p-3 text-xs font-medium text-muted-foreground">Date</th>
                  <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
                    <td className="p-3 text-sm">{log.user}</td>
                    <td className="p-3 text-sm">{log.action}</td>
                    <td className="p-3 text-sm font-mono text-xs">{log.resource}</td>
                    <td className="p-3 text-sm text-muted-foreground">{log.date}</td>
                    <td className="p-3">
                      <Badge className={cn("text-xs", log.status === 'success' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive')}>
                        {log.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
