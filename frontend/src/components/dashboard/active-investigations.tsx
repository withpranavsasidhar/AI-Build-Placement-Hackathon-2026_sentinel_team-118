'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Edit, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Badge as BadgeIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const investigations = [
  {
    id: 'INV-2024-001',
    priority: 'high',
    marketplace: 'Flipkart',
    evidenceScore: 87,
    trustScore: 23,
    investigator: 'John Doe',
    status: 'in-progress',
    createdAt: '2 hours ago'
  },
  {
    id: 'INV-2024-002',
    priority: 'medium',
    marketplace: 'Amazon',
    evidenceScore: 72,
    trustScore: 45,
    investigator: 'Jane Smith',
    status: 'pending',
    createdAt: '5 hours ago'
  },
  {
    id: 'INV-2024-003',
    priority: 'high',
    marketplace: 'Flipkart',
    evidenceScore: 91,
    trustScore: 15,
    investigator: 'Mike Johnson',
    status: 'review',
    createdAt: '1 day ago'
  },
  {
    id: 'INV-2024-004',
    priority: 'low',
    marketplace: 'Myntra',
    evidenceScore: 54,
    trustScore: 67,
    investigator: 'Sarah Wilson',
    status: 'completed',
    createdAt: '2 days ago'
  },
  {
    id: 'INV-2024-005',
    priority: 'medium',
    marketplace: 'Flipkart',
    evidenceScore: 68,
    trustScore: 38,
    investigator: 'Tom Brown',
    status: 'in-progress',
    createdAt: '3 days ago'
  },
];

const priorityColors: Record<string, string> = {
  high: 'bg-destructive/10 text-destructive border-destructive/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  low: 'bg-success/10 text-success border-success/20',
};

const statusColors: Record<string, string> = {
  'in-progress': 'bg-primary/10 text-primary',
  pending: 'bg-muted text-muted-foreground',
  review: 'bg-warning/10 text-warning',
  completed: 'bg-success/10 text-success',
};

const statusIcons: Record<string, any> = {
  'in-progress': Clock,
  pending: Clock,
  review: AlertTriangle,
  completed: CheckCircle,
};

export function ActiveInvestigations() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInvestigations = investigations.filter(inv =>
    inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.marketplace.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.investigator.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Active Investigations</h2>
              <p className="text-sm text-muted-foreground">23 ongoing cases</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search investigations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-9"
            />
          </div>
          <Button variant="outline" size="icon" className="h-9 w-9">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Case ID</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Priority</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Marketplace</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Evidence</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Trust</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Investigator</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvestigations.map((investigation, index) => {
              const StatusIcon = statusIcons[investigation.status];
              return (
                <motion.tr
                  key={investigation.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="p-4">
                    <span className="font-medium text-sm">{investigation.id}</span>
                  </td>
                  <td className="p-4">
                    <Badge className={cn("text-xs", priorityColors[investigation.priority])}>
                      {investigation.priority}
                    </Badge>
                  </td>
                  <td className="p-4 text-sm">{investigation.marketplace}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-[60px]">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            investigation.evidenceScore >= 80 ? "bg-destructive" :
                            investigation.evidenceScore >= 60 ? "bg-warning" : "bg-success"
                          )}
                          style={{ width: `${investigation.evidenceScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{investigation.evidenceScore}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-[60px]">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            investigation.trustScore <= 30 ? "bg-destructive" :
                            investigation.trustScore <= 60 ? "bg-warning" : "bg-success"
                          )}
                          style={{ width: `${investigation.trustScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{investigation.trustScore}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{investigation.investigator}</td>
                  <td className="p-4">
                    <Badge className={cn("text-xs flex items-center gap-1", statusColors[investigation.status])}>
                      <StatusIcon className="h-3 w-3" />
                      {investigation.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-border/50 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Showing 5 of 23 investigations</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </div>
  );
}