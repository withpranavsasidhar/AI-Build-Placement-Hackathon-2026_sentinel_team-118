'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Search, 
  Bell, 
  Cpu, 
  Globe, 
  Sun, 
  Moon, 
  User, 
  Settings, 
  LogOut,
  Menu,
  X,
  Shield,
  Activity,
  AlertTriangle,
  TrendingUp,
  Package,
  MessageSquare,
  FileText,
  BarChart3,
  Eye,
  Zap,
  Clock,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { KPICard } from './kpi-card';
import { AICommandCenter } from './ai-command-center';
import { ActiveInvestigations } from './active-investigations';
import { RiskAlertsPanel } from './risk-alerts-panel';
import { MarketplaceHealth } from './marketplace-health';
import { RecentActivity } from './recent-activity';
import { QuickActions } from './quick-actions';
import { AIInsightsPanel } from './ai-insights-panel';
import { NotificationsPanel } from './notifications-panel';
import { Sidebar } from './sidebar';
import { TopNavigation } from './top-navigation';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4 }
  }
};

export function DashboardContent() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <div className={cn(
        "transition-all duration-300",
        sidebarOpen ? "lg:ml-64" : "lg:ml-20"
      )}>
        {/* Top Navigation */}
        <TopNavigation />

        {/* Dashboard Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="p-6 lg:p-8"
        >
          {/* Hero Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
                  Welcome back, Investigator
                </h1>
                <p className="text-muted-foreground text-lg">
                  Enterprise Trust Intelligence Command Center
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="sentinel-card border border-border/50 bg-card/50 backdrop-blur-sm rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Marketplace</p>
                      <p className="text-sm font-semibold">Flipkart Marketplace</p>
                    </div>
                  </div>
                </div>
                
                <div className="sentinel-card border border-border/50 bg-card/50 backdrop-blur-sm rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Current Time</p>
                      <p className="text-sm font-semibold">{mounted && formatTime(currentTime)}</p>
                    </div>
                  </div>
                </div>

                <div className="sentinel-card border border-success/20 bg-success/5 backdrop-blur-sm rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <div>
                      <p className="text-xs text-muted-foreground">AI Status</p>
                      <p className="text-sm font-semibold text-success">Operational</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* KPI Grid */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard
                title="Marketplace Health"
                value="94.2%"
                change="+2.3%"
                trend="up"
                icon={Shield}
                color="primary"
              />
              <KPICard
                title="Trust Score"
                value="847"
                change="+12"
                trend="up"
                icon={Activity}
                color="success"
              />
              <KPICard
                title="Open Investigations"
                value="23"
                change="-5"
                trend="down"
                icon={FileText}
                color="warning"
              />
              <KPICard
                title="High Risk Alerts"
                value="7"
                change="+2"
                trend="up"
                icon={AlertTriangle}
                color="destructive"
              />
            </div>
          </motion.div>

          {/* Secondary KPI Row */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard
                title="Products Analysed"
                value="1,247"
                change="+324"
                trend="up"
                icon={Package}
                color="primary"
                compact
              />
              <KPICard
                title="Reviews Analysed"
                value="3,891"
                change="+892"
                trend="up"
                icon={MessageSquare}
                color="success"
                compact
              />
              <KPICard
                title="Counterfeit Cases"
                value="15"
                change="-3"
                trend="down"
                icon={Eye}
                color="warning"
                compact
              />
              <KPICard
                title="Fraud Detection Rate"
                value="99.7%"
                change="+0.2%"
                trend="up"
                icon={Zap}
                color="primary"
                compact
              />
            </div>
          </motion.div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - 2 columns wide */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI Command Center */}
              <motion.div variants={itemVariants}>
                <AICommandCenter />
              </motion.div>

              {/* Active Investigations */}
              <motion.div variants={itemVariants}>
                <ActiveInvestigations />
              </motion.div>

              {/* Marketplace Health Charts */}
              <motion.div variants={itemVariants}>
                <MarketplaceHealth />
              </motion.div>
            </div>

            {/* Right Column - 1 column wide */}
            <div className="space-y-6">
              {/* Risk Alerts */}
              <motion.div variants={itemVariants}>
                <RiskAlertsPanel />
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={itemVariants}>
                <QuickActions />
              </motion.div>

              {/* AI Insights */}
              <motion.div variants={itemVariants}>
                <AIInsightsPanel />
              </motion.div>

              {/* Recent Activity */}
              <motion.div variants={itemVariants}>
                <RecentActivity />
              </motion.div>

              {/* Notifications */}
              <motion.div variants={itemVariants}>
                <NotificationsPanel />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}