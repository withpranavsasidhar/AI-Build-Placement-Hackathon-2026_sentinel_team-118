import { RiskLevel, TrustAction, IntelligenceModule } from '@/types';

export const SIDEBAR_WIDTH_EXPANDED = 260;
export const SIDEBAR_WIDTH_COLLAPSED = 64;
export const TOP_NAV_HEIGHT = 56;
export const CONTAINER_MAX_WIDTH = 1440;
export const CARD_PADDING = 20;
export const SECTION_PADDING = 24;
export const PAGE_PADDING = 32;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const ANIMATION_DURATION = {
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
  slower: 0.4,
};

export const RISK_LEVELS: RiskLevel[] = ['critical', 'high', 'suspicious', 'moderate', 'trusted'];
export const TRUST_ACTIONS: TrustAction[] = ['reject', 'escalate', 'hold', 'monitor', 'approve'];
export const INTELLIGENCE_MODULES: IntelligenceModule[] = ['fraud', 'counterfeit', 'review', 'behavior', 'evidence', 'trust', 'decision'];
