import { Metadata } from 'next';
import { ProductAnalysisContent } from '@/components/dashboard/products/product-analysis-content';

export const metadata: Metadata = {
  title: 'Product Analysis | Sentinel',
  description: 'AI-powered counterfeit detection and product trust analysis',
};

export default function ProductAnalysisPage() {
  return <ProductAnalysisContent />;
}