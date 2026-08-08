'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Download, FileText, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sidebar } from '../sidebar';
import { TopNavigation } from '../top-navigation';
import { AnalyticsHeader } from './analytics-header';
import { AnalyticsFilters } from './analytics-filters';
import { KPICards } from './kpi-cards';
import { FraudTrendChart } from './fraud-trend-chart';
import { TrustDistributionChart } from './trust-distribution-chart';
import { MarketplaceHealthChart } from './marketplace-health-chart';
import { ReviewIntegrityChart } from './review-integrity-chart';
import { CounterfeitInsights } from './counterfeit-insights';
import { AIInsightsPanel } from './ai-insights-panel';
import { RiskHeatmap } from './risk-heatmap';
import { ActivityTimeline } from './activity-timeline';
import { ReportsCenter } from './reports-center';

export function AnalyticsContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className={cn("transition-all duration-300", sidebarOpen ? "lg:ml-64" : "lg:ml-20")}>
        <TopNavigation />

        <div className="p-6 lg:p-8">
          {/* Page Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <AnalyticsHeader />
          </motion.div>

          {/* Filter Toolbar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
            <AnalyticsFilters />
          </motion.div>

          {/* KPI Cards */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6">
            <KPICards />
          </motion.div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <FraudTrendChart />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <TrustDistributionChart />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <MarketplaceHealthChart />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
              <ReviewIntegrityChart />
            </motion.div>
          </div>

          {/* Counterfeit Insights & AI Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <CounterfeitInsights />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
              <AIInsightsPanel />
            </motion.div>
          </div>

          {/* Risk Heatmap & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="lg:col-span-2">
              <RiskHeatmap />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
              <ActivityTimeline />
            </motion.div>
          </div>

          {/* Reports Center */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <ReportsCenter />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
