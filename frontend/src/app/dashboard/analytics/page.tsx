import { Metadata } from 'next';
import { AnalyticsContent } from '@/components/dashboard/analytics/analytics-content';

export const metadata: Metadata = {
  title: 'Enterprise Analytics | Sentinel',
  description: 'Business intelligence dashboard for Trust & Safety operations',
};

export default function AnalyticsPage() {
  return <AnalyticsContent />;
}