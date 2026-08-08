'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Edit, Camera, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sidebar } from '../sidebar';
import { TopNavigation } from '../top-navigation';
import { ProfileHeader } from './profile-header';
import { ProfileOverview } from './profile-overview';
import { PersonalInformation } from './personal-information';
import { ProfessionalInformation } from './professional-information';
import { SecurityOverview } from './security-overview';
import { AccountActivity } from './account-activity';
import { SessionManagement } from './session-management';
import { NotificationPreferences } from './notification-preferences';
import { AchievementCards } from './achievement-cards';
import { UsageStatistics } from './usage-statistics';
import { ProfileCompletion } from './profile-completion';
import { ConnectedAccounts } from './connected-accounts';

export function ProfileContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className={cn("transition-all duration-300", sidebarOpen ? "lg:ml-64" : "lg:ml-20")}>
        <TopNavigation />

        <div className="p-6 lg:p-8">
          <ProfileHeader />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            {/* Left Column - Profile Info */}
            <div className="space-y-6">
              <ProfileOverview />
              <PersonalInformation />
              <ProfessionalInformation />
              <ConnectedAccounts />
            </div>

            {/* Middle Column - Activity & Security */}
            <div className="space-y-6">
              <AccountActivity />
              <SecurityOverview />
              <SessionManagement />
              <NotificationPreferences />
            </div>

            {/* Right Column - Stats & Achievements */}
            <div className="space-y-6">
              <ProfileCompletion />
              <UsageStatistics />
              <AchievementCards />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
