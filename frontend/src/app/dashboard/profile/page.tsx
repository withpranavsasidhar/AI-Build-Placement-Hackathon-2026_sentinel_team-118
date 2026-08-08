import { Metadata } from 'next';
import { ProfileContent } from '@/components/dashboard/profile/profile-content';

export const metadata: Metadata = {
  title: 'Profile | Sentinel',
  description: 'User profile and account management',
};

export default function ProfilePage() {
  return <ProfileContent />;
}
