import { Metadata } from 'next';
import { ReviewAnalysisContent } from '@/components/dashboard/reviews/review-analysis-content';

export const metadata: Metadata = {
  title: 'Review Intelligence | Sentinel',
  description: 'AI-powered fake review detection and trust analysis',
};

export default function ReviewAnalysisPage() {
  return <ReviewAnalysisContent />;
}