'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, User, Bell, Shield, Palette, Plug, Key, Users, FileText, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sidebar } from '../sidebar';
import { TopNavigation } from '../top-navigation';
import { SettingsHeader } from './settings-header';
import { GeneralSettings } from './general-settings';
import { OrganizationSettings } from './organization-settings';
import { NotificationSettings } from './notification-settings';
import { SecuritySettings } from './security-settings';
import { AppearanceSettings } from './appearance-settings';
import { IntegrationSettings } from './integration-settings';
import { APIKeysSettings } from './api-keys-settings';
import { RoleManagement } from './role-management';
import { AuditLogSettings } from './audit-log-settings';
import { DangerZone } from './danger-zone';

type SettingsTab = 'general' | 'organization' | 'notifications' | 'security' | 'appearance' | 'integrations' | 'api-keys' | 'roles' | 'audit-logs' | 'danger-zone';

const tabs = [
  { id: 'general' as SettingsTab, label: 'General', icon: Settings },
  { id: 'organization' as SettingsTab, label: 'Organization', icon: User },
  { id: 'notifications' as SettingsTab, label: 'Notifications', icon: Bell },
  { id: 'security' as SettingsTab, label: 'Security', icon: Shield },
  { id: 'appearance' as SettingsTab, label: 'Appearance', icon: Palette },
  { id: 'integrations' as SettingsTab, label: 'Integrations', icon: Plug },
  { id: 'api-keys' as SettingsTab, label: 'API Keys', icon: Key },
  { id: 'roles' as SettingsTab, label: 'Roles & Permissions', icon: Users },
  { id: 'audit-logs' as SettingsTab, label: 'Audit Logs', icon: FileText },
  { id: 'danger-zone' as SettingsTab, label: 'Danger Zone', icon: AlertTriangle },
];

export function SettingsContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className={cn("transition-all duration-300", sidebarOpen ? "lg:ml-64" : "lg:ml-20")}>
        <TopNavigation />

        <div className="p-6 lg:p-8">
          <SettingsHeader />

          <div className="flex gap-6 mt-6">
            {/* Left Navigation */}
            <div className="w-64 shrink-0">
              <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm p-2">
                <nav className="space-y-1">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                          isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted/50"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Content Panel */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                {activeTab === 'general' && (
                  <motion.div key="general" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <GeneralSettings />
                  </motion.div>
                )}
                {activeTab === 'organization' && (
                  <motion.div key="organization" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <OrganizationSettings />
                  </motion.div>
                )}
                {activeTab === 'notifications' && (
                  <motion.div key="notifications" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <NotificationSettings />
                  </motion.div>
                )}
                {activeTab === 'security' && (
                  <motion.div key="security" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <SecuritySettings />
                  </motion.div>
                )}
                {activeTab === 'appearance' && (
                  <motion.div key="appearance" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <AppearanceSettings />
                  </motion.div>
                )}
                {activeTab === 'integrations' && (
                  <motion.div key="integrations" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <IntegrationSettings />
                  </motion.div>
                )}
                {activeTab === 'api-keys' && (
                  <motion.div key="api-keys" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <APIKeysSettings />
                  </motion.div>
                )}
                {activeTab === 'roles' && (
                  <motion.div key="roles" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <RoleManagement />
                  </motion.div>
                )}
                {activeTab === 'audit-logs' && (
                  <motion.div key="audit-logs" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <AuditLogSettings />
                  </motion.div>
                )}
                {activeTab === 'danger-zone' && (
                  <motion.div key="danger-zone" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <DangerZone />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
