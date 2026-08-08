import { Metadata } from 'next';
import { SettingsContent } from '@/components/dashboard/settings/settings-content';

export const metadata: Metadata = {
  title: 'Settings | Sentinel',
  description: 'Enterprise settings and administration console',
};

export default function SettingsPage() {
  return <SettingsContent />;
}
