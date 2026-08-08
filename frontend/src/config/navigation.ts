import { SentinelIconName } from '@/lib/icons';

export interface NavItem {
  label: string;
  href: string;
  icon: SentinelIconName;
  badge?: number;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navigationConfig: NavSection[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
      { label: 'Analytics', href: '/analytics', icon: 'analytics' },
    ],
  },
  {
    title: 'Intelligence',
    items: [
      { label: 'Fraud', href: '/intelligence/fraud', icon: 'fraud' },
      { label: 'Counterfeit', href: '/intelligence/counterfeit', icon: 'counterfeit' },
      { label: 'Reviews', href: '/intelligence/reviews', icon: 'reviews' },
      { label: 'Behavior', href: '/intelligence/behavior', icon: 'behavior' },
    ],
  },
  {
    title: 'Trust',
    items: [
      { label: 'Trust Assessment', href: '/trust', icon: 'trust' },
      { label: 'Evidence', href: '/evidence', icon: 'evidence' },
      { label: 'Decisions', href: '/decisions', icon: 'approve' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Investigations', href: '/investigations', icon: 'investigation' },
      { label: 'Cases', href: '/cases', icon: 'document', badge: 12 },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Settings', href: '/settings', icon: 'settings' },
      { label: 'Profile', href: '/profile', icon: 'profile' },
    ],
  },
];
