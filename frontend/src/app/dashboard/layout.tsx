import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | Sentinel',
  description: 'Enterprise Trust Intelligence Command Center',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
