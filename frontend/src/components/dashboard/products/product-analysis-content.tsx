'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Upload, 
  X, 
  Search, 
  Filter, 
  Clock, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Brain,
  Eye,
  FileText,
  Download,
  Share2,
  RefreshCw,
  Zap,
  Image as ImageIcon,
  Trash2,
  Plus,
  History
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Sidebar } from '../sidebar';
import { TopNavigation } from '../top-navigation';
import { ProductUpload } from './product-upload';
import { AIAnalysisPanel } from './ai-analysis-panel';
import { ResultsPanel } from './results-panel';
import { EvidencePanel } from './evidence-panel';
import { DecisionIntelligence } from './decision-intelligence';
import { InvestigatorPanel } from './investigator-panel';
import { AnalysisHistory } from './analysis-history';

type AnalysisState = 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error';

interface AnalysisResult {
  id: string;
  productName: string;
  category: string;
  brand: string;
  marketplace: string;
  analysisTime: string;
  trustScore: number;
  confidenceScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  authenticityStatus: 'authentic' | 'suspicious' | 'counterfeit';
  recommendation: 'approve' | 'monitor' | 'escalate' | 'reject';
  findings: Finding[];
  evidence: Evidence[];
}

interface Finding {
  id: string;
  type: 'counterfeit' | 'logo' | 'packaging' | 'ocr' | 'price' | 'duplicate' | 'similarity';
  status: 'detected' | 'not-detected' | 'inconclusive';
  confidence: number;
  description: string;
}

interface Evidence {
  id: string;
  type: 'image' | 'logo' | 'text' | 'match' | 'brand' | 'metadata';
  content: string;
  confidence: number;
}

export function ProductAnalysisContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);

  const stages = [
    { name: 'Observe', icon: Eye },
    { name: 'Analyze', icon: Brain },
    { name: 'Correlate', icon: Zap },
    { name: 'Evaluate', icon: Shield },
    { name: 'Explain', icon: FileText },
    { name: 'Validate', icon: CheckCircle },
    { name: 'Learn', icon: RefreshCw },
  ];

  const handleUpload = (image: string) => {
    setUploadedImage(image);
    setAnalysisState('analyzing');
    simulateAnalysis();
  };

  const simulateAnalysis = () => {
    let progress = 0;
    let stageIndex = 0;

    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setAnalysisProgress(100);
        setCurrentStage(stages.length - 1);
        setTimeout(() => {
          setAnalysisState('complete');
          setAnalysisResult(generateMockResult());
        }, 500);
      } else {
        setAnalysisProgress(progress);
        const newStageIndex = Math.floor((progress / 100) * stages.length);
        if (newStageIndex !== stageIndex && newStageIndex < stages.length) {
          stageIndex = newStageIndex;
          setCurrentStage(stageIndex);
        }
      }
    }, 300);
  };

  const generateMockResult = (): AnalysisResult => ({
    id: `ANL-${Date.now()}`,
    productName: 'iPhone 15 Pro Max 256GB',
    category: 'Electronics',
    brand: 'Apple',
    marketplace: 'Flipkart',
    analysisTime: new Date().toLocaleString(),
    trustScore: 67,
    confidenceScore: 94,
    riskLevel: 'medium',
    authenticityStatus: 'suspicious',
    recommendation: 'escalate',
    findings: [
      {
        id: '1',
        type: 'similarity',
        status: 'detected',
        confidence: 87,
        description: 'Image similarity match 87% with known authentic product'
      },
      {
        id: '2',
        type: 'logo',
        status: 'detected',
        confidence: 72,
        description: 'Apple logo detected with minor distortions'
      },
      {
        id: '3',
        type: 'price',
        status: 'detected',
        confidence: 91,
        description: 'Price 45% below market average for this product'
      },
      {
        id: '4',
        type: 'packaging',
        status: 'inconclusive',
        confidence: 54,
        description: 'Packaging details partially visible, inconclusive'
      },
      {
        id: '5',
        type: 'duplicate',
        status: 'not-detected',
        confidence: 23,
        description: 'No duplicate listings found across marketplaces'
      },
    ],
    evidence: [
      {
        id: '1',
        type: 'image',
        content: 'Original product image uploaded',
        confidence: 100
      },
      {
        id: '2',
        type: 'logo',
        content: 'Apple logo detected in top-left corner',
        confidence: 72
      },
      {
        id: '3',
        type: 'text',
        content: 'OCR extracted: "iPhone 15 Pro Max 256GB - Titanium"',
        confidence: 89
      },
      {
        id: '4',
        type: 'brand',
        content: 'Brand validation: Apple trademark match',
        confidence: 95
      },
      {
        id: '5',
        type: 'metadata',
        content: 'Image metadata: No manipulation detected',
        confidence: 78
      },
    ]
  });

  const handleReset = () => {
    setAnalysisState('idle');
    setUploadedImage(null);
    setAnalysisResult(null);
    setAnalysisProgress(0);
    setCurrentStage(0);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className={cn(
        "transition-all duration-300",
        sidebarOpen ? "lg:ml-64" : "lg:ml-20"
      )}>
        <TopNavigation />

        <div className="p-6 lg:p-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight">Product Analysis</h1>
                </div>
                <p className="text-muted-foreground text-lg">
                  Analyze marketplace products using Sentinel's Explainable AI pipeline
                </p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Image
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Sample Product
                </Button>
                <Button variant="outline" size="sm">
                  <History className="h-4 w-4 mr-2" />
                  Recent Analyses
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Main Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Upload & Analysis */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode="wait">
                {analysisState === 'idle' && (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <ProductUpload onUpload={handleUpload} />
                  </motion.div>
                )}

                {(analysisState === 'analyzing' || analysisState === 'uploading') && (
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <AIAnalysisPanel
                      progress={analysisProgress}
                      currentStage={currentStage}
                      stages={stages}
                      uploadedImage={uploadedImage}
                    />
                  </motion.div>
                )}

                {analysisState === 'complete' && analysisResult && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    <ResultsPanel result={analysisResult} />
                    <EvidencePanel evidence={analysisResult.evidence} />
                    <DecisionIntelligence result={analysisResult} />
                    <InvestigatorPanel result={analysisResult} />
                    <div className="flex justify-end">
                      <Button onClick={handleReset} variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Analyze Another Product
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Column - History */}
            <div>
              <AnalysisHistory />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}