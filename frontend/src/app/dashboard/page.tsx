import { Metadata } from 'next';
import { DashboardContent } from '@/components/dashboard/dashboard-content';

export const metadata: Metadata = {
  title: 'Dashboard | Sentinel',
  description: 'Enterprise Trust Intelligence Command Center',
};

export default function DashboardPage() {
  return <DashboardContent />;
}