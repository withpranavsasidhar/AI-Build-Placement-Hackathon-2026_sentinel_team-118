'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, Filter, Plus, Download, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sidebar } from '../sidebar';
import { TopNavigation } from '../top-navigation';
import { InvestigationHeader } from './investigation-header';
import { CaseOverview } from './case-overview';
import { EvidenceTimeline } from './evidence-timeline';
import { EvidenceGallery } from './evidence-gallery';
import { AIReasoningPanel } from './ai-reasoning-panel';
import { TrustDecisionPanel } from './trust-decision-panel';
import { CaseActivityTimeline } from './case-activity-timeline';
import { InvestigatorNotes } from './investigator-notes';
import { AssignmentPanel } from './assignment-panel';
import { DecisionHistory } from './decision-history';
import { RelatedCases } from './related-cases';

const mockCase = {
  id: 'INV-2024-001',
  marketplace: 'Flipkart',
  priority: 'high',
  status: 'in-progress',
  assignedInvestigator: 'John Doe',
  createdDate: '2024-01-15',
  lastUpdated: '2 hours ago',
  trustScore: 67,
  evidenceScore: 87,
  riskLevel: 'medium',
  summary: 'Counterfeit product investigation for iPhone 15 Pro Max',
  description: 'Investigation into potential counterfeit iPhone 15 Pro Max listing detected through AI image analysis',
  affectedProduct: 'iPhone 15 Pro Max 256GB',
  affectedSeller: 'TechStore Official',
};

export function InvestigationContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className={cn("transition-all duration-300", sidebarOpen ? "lg:ml-64" : "lg:ml-20")}>
        <TopNavigation />

        <div className="p-6 lg:p-8">
          {/* Page Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight">Investigation Workspace</h1>
                </div>
                <p className="text-muted-foreground text-lg">
                  AI-assisted investigation for Trust & Safety teams
                </p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Case
                </Button>
                <Button variant="outline" size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Search Cases
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Case Header */}
          <InvestigationHeader case={mockCase} />

          {/* Three-Column Investigation Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* Left Column - Case Details */}
            <div className="space-y-6">
              <CaseOverview case={mockCase} />
              <AssignmentPanel case={mockCase} />
              <RelatedCases />
            </div>

            {/* Middle Column - Evidence & Analysis */}
            <div className="space-y-6">
              <EvidenceTimeline />
              <EvidenceGallery />
              <AIReasoningPanel />
            </div>

            {/* Right Column - Decisions & Activity */}
            <div className="space-y-6">
              <TrustDecisionPanel case={mockCase} />
              <InvestigatorNotes />
              <CaseActivityTimeline />
              <DecisionHistory />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
