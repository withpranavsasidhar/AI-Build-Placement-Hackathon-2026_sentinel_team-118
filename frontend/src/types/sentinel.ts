export type RiskLevel = 'critical' | 'high' | 'suspicious' | 'moderate' | 'trusted';
export type TrustAction = 'approve' | 'monitor' | 'hold' | 'escalate' | 'reject';
export type InvestigationStatus = 'open' | 'in_progress' | 'under_review' | 'resolved' | 'escalated' | 'closed';
export type EvidenceStatus = 'verified' | 'pending' | 'disputed' | 'rejected';
export type MarketplaceEntity = 'buyer' | 'seller' | 'product' | 'transaction' | 'review';
export type IntelligenceModule = 'fraud' | 'counterfeit' | 'review' | 'behavior' | 'evidence' | 'trust' | 'decision';

export interface RiskIndicatorConfig {
  label: string;
  colorVar: string;
  iconName: string;
  description: string;
}

export interface TrustScore {
  score: number; // 0-100
  level: RiskLevel;
  actionRecommendation: TrustAction;
}

export interface EvidenceItem {
  id: string;
  type: string;
  title: string;
  description: string;
  confidence: number; // 0-100
  status: EvidenceStatus;
  timestamp: string;
  sourceModule: IntelligenceModule;
}

export interface Investigation {
  id: string;
  title: string;
  status: InvestigationStatus;
  riskLevel: RiskLevel;
  assignee: string;
  createdAt: string;
  updatedAt: string;
  evidenceCount: number;
}

export interface MetricData {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  iconName: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: string;
  actor: string;
  metadata?: Record<string, any>;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  timestamp: string;
}

export const RISK_CONFIG: Record<RiskLevel, RiskIndicatorConfig> = {
  critical: { label: 'Critical', colorVar: '--risk-critical', iconName: 'riskCritical', description: 'Immediate action required' },
  high: { label: 'High', colorVar: '--risk-high', iconName: 'riskHigh', description: 'High probability of risk' },
  suspicious: { label: 'Suspicious', colorVar: '--risk-suspicious', iconName: 'riskSuspicious', description: 'Anomalous behavior detected' },
  moderate: { label: 'Moderate', colorVar: '--risk-moderate', iconName: 'riskModerate', description: 'Some risk factors present' },
  trusted: { label: 'Trusted', colorVar: '--risk-trusted', iconName: 'riskTrusted', description: 'No significant risk detected' },
};

export const TRUST_ACTION_CONFIG: Record<TrustAction, { label: string; description: string; iconName: string; colorVar: string }> = {
  approve: { label: 'Approve', description: 'Allow the transaction/entity', iconName: 'approve', colorVar: '--action-approve' },
  monitor: { label: 'Monitor', description: 'Allow but flag for ongoing observation', iconName: 'monitor', colorVar: '--action-monitor' },
  hold: { label: 'Hold', description: 'Temporarily pause for manual review', iconName: 'hold', colorVar: '--action-hold' },
  escalate: { label: 'Escalate', description: 'Send to senior analysts', iconName: 'escalate', colorVar: '--action-escalate' },
  reject: { label: 'Reject', description: 'Deny the transaction/entity', iconName: 'reject', colorVar: '--action-reject' },
};
