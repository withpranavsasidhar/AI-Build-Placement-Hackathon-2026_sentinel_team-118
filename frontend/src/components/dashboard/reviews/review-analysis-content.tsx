'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Upload, History, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sidebar } from '../sidebar';
import { TopNavigation } from '../top-navigation';
import { ReviewInput } from './review-input';
import { ReviewAnalysisPanel } from './review-analysis-panel';
import { ReviewInsights } from './review-insights';
import { ReviewEvidence } from './review-evidence';
import { TrustAssessment } from './trust-assessment';
import { RecommendationPanel } from './recommendation-panel';
import { ReviewHistoryTable } from './review-history-table';

type AnalysisState = 'idle' | 'analyzing' | 'complete';

interface ReviewResult {
  id: string;
  reviewText: string;
  reviewLength: number;
  language: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  writingStyle: string;
  spamProbability: number;
  authenticityScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  trustScore: number;
  confidenceScore: number;
  aiGeneratedProbability: number;
  duplicateProbability: number;
  toxicityScore: number;
  recommendation: 'approve' | 'monitor' | 'escalate' | 'reject';
  insights: any[];
  evidence: any[];
}

export function ReviewAnalysisContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [reviewText, setReviewText] = useState('');
  const [analysisResult, setAnalysisResult] = useState<ReviewResult | null>(null);
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);

  const stages = [
    { name: 'Observe', icon: '👁️' },
    { name: 'Analyze', icon: '🔬' },
    { name: 'Correlate', icon: '🔗' },
    { name: 'Evaluate', icon: '⚖️' },
    { name: 'Explain', icon: '💡' },
    { name: 'Validate', icon: '✅' },
    { name: 'Learn', icon: '🧠' },
  ];

  const handleAnalyze = (text: string) => {
    setReviewText(text);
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
        setProgress(100);
        setCurrentStage(stages.length - 1);
        setTimeout(() => {
          setAnalysisState('complete');
          setAnalysisResult(generateMockResult());
        }, 500);
      } else {
        setProgress(progress);
        const newStageIndex = Math.floor((progress / 100) * stages.length);
        if (newStageIndex !== stageIndex && newStageIndex < stages.length) {
          stageIndex = newStageIndex;
          setCurrentStage(stageIndex);
        }
      }
    }, 300);
  };

  const generateMockResult = (): ReviewResult => ({
    id: `REV-${Date.now()}`,
    reviewText: reviewText,
    reviewLength: reviewText.length,
    language: 'English',
    sentiment: 'positive',
    writingStyle: 'Enthusiastic',
    spamProbability: 23,
    authenticityScore: 78,
    riskLevel: 'medium',
    trustScore: 72,
    confidenceScore: 91,
    aiGeneratedProbability: 34,
    duplicateProbability: 12,
    toxicityScore: 5,
    recommendation: 'monitor',
    insights: [
      { type: 'fake', status: 'detected', confidence: 34, description: '34% probability of AI-generated content' },
      { type: 'sentiment', status: 'detected', confidence: 87, description: 'Strong positive sentiment detected' },
      { type: 'duplicate', status: 'not-detected', confidence: 12, description: 'No duplicate patterns found' },
      { type: 'toxicity', status: 'not-detected', confidence: 5, description: 'No toxic language detected' },
    ],
    evidence: [
      { type: 'phrase', content: 'Great product, highly recommend!', confidence: 89 },
      { type: 'keyword', content: 'excellent, amazing, perfect', confidence: 76 },
      { type: 'pattern', content: 'Enthusiastic writing style', confidence: 82 },
      { type: 'similarity', content: '78% similar to authentic reviews', confidence: 78 },
    ]
  });

  const handleReset = () => {
    setAnalysisState('idle');
    setReviewText('');
    setAnalysisResult(null);
    setProgress(0);
    setCurrentStage(0);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className={cn("transition-all duration-300", sidebarOpen ? "lg:ml-64" : "lg:ml-20")}>
        <TopNavigation />

        <div className="p-6 lg:p-8">
          {/* Page Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <MessageSquare className="h-5 w-5 text-primary" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight">Review Intelligence</h1>
                </div>
                <p className="text-muted-foreground text-lg">
                  Analyze marketplace reviews using Sentinel's Explainable AI pipeline
                </p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Analyze Review
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Load Sample
                </Button>
                <Button variant="outline" size="sm">
                  <History className="h-4 w-4 mr-2" />
                  View History
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Main Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Input & Analysis */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode="wait">
                {analysisState === 'idle' && (
                  <motion.div key="input" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                    <ReviewInput onAnalyze={handleAnalyze} />
                  </motion.div>
                )}

                {analysisState === 'analyzing' && (
                  <motion.div key="analyzing" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                    <ReviewAnalysisPanel progress={progress} currentStage={currentStage} stages={stages} />
                  </motion.div>
                )}

                {analysisState === 'complete' && analysisResult && (
                  <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                    <ReviewInsights result={analysisResult} />
                    <ReviewEvidence evidence={analysisResult.evidence} />
                    <TrustAssessment result={analysisResult} />
                    <RecommendationPanel result={analysisResult} />
                    <div className="flex justify-end">
                      <Button onClick={handleReset} variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Analyze Another Review
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Column - History */}
            <div>
              <ReviewHistoryTable />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}