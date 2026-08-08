import { Metadata } from 'next';
import { NotFoundContent } from '@/components/sentinel/not-found-content';

export const metadata: Metadata = {
  title: 'Page Not Found | Sentinel',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return <NotFoundContent />;
}
