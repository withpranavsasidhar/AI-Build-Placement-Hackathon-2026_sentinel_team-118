'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, X, Check, AlertCircle, FileText, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface ReviewInputProps {
  onAnalyze: (text: string) => void;
}

const sampleReviews = [
  "This product is absolutely amazing! Best purchase I've ever made. The quality is exceptional and it arrived exactly as described. Highly recommend to everyone!",
  "Terrible experience. Product broke after 2 days. Customer service was unhelpful. Would not recommend.",
  "Good value for money. Works as expected. Shipping was fast. Overall satisfied with the purchase.",
];

export function ReviewInput({ onAnalyze }: ReviewInputProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = () => {
    if (!text.trim()) {
      setError('Please enter a review to analyze');
      return;
    }
    if (text.length < 10) {
      setError('Review must be at least 10 characters');
      return;
    }
    setError(null);
    onAnalyze(text);
  };

  const loadSample = (index: number) => {
    setText(sampleReviews[index]);
    setError(null);
  };

  const characterCount = text.length;
  const maxChars = 5000;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <MessageSquare className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Review Input</h2>
            <p className="text-sm text-muted-foreground">
              Enter or paste a marketplace review for AI analysis
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          <div className="relative">
            <Textarea
              placeholder="Paste or type the review text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[200px] resize-none text-base"
              maxLength={maxChars}
            />
            <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
              {characterCount}/{maxChars}
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-2 text-destructive text-sm"
            >
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </motion.div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setText('')}
                disabled={!text}
              >
                <X className="h-4 w-4 mr-2" />
                Clear
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadSample(0)}
              >
                <FileText className="h-4 w-4 mr-2" />
                Sample 1
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadSample(1)}
              >
                <FileText className="h-4 w-4 mr-2" />
                Sample 2
              </Button>
            </div>

            <Button onClick={handleAnalyze} size="lg" disabled={!text.trim()}>
              <Sparkles className="h-4 w-4 mr-2" />
              Analyze Review
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}