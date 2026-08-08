import { Metadata } from 'next';
import { InvestigationContent } from '@/components/dashboard/investigations/investigation-content';

export const metadata: Metadata = {
  title: 'Investigations | Sentinel',
  description: 'AI-assisted investigation workspace for Trust & Safety teams',
};

export default function InvestigationPage() {
  return <InvestigationContent />;
}