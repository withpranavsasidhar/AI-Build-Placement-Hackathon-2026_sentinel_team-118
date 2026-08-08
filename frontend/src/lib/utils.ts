import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { RiskLevel, InvestigationStatus, EvidenceStatus } from "@/types/sentinel";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number with locale-aware separators.
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

/**
 * Format a number as a percentage string.
 */
export function formatPercentage(num: number, decimals = 1): string {
  return `${num.toFixed(decimals)}%`;
}

/**
 * Format a date as relative time (e.g., "2h ago", "Yesterday").
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/**
 * Format a number as currency.
 */
export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}

/**
 * Truncate text with ellipsis.
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

/**
 * Get the Tailwind color class for a risk level.
 */
export function getRiskColor(level: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    critical: "text-risk-critical",
    high: "text-risk-high",
    suspicious: "text-risk-suspicious",
    moderate: "text-risk-moderate",
    trusted: "text-risk-trusted",
  };
  return map[level];
}

/**
 * Get the Tailwind background color class for a risk level.
 */
export function getRiskBgColor(level: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    critical: "bg-risk-critical/10",
    high: "bg-risk-high/10",
    suspicious: "bg-risk-suspicious/10",
    moderate: "bg-risk-moderate/10",
    trusted: "bg-risk-trusted/10",
  };
  return map[level];
}

/**
 * Get the color class for a trust score.
 */
export function getTrustColor(score: number): string {
  if (score >= 80) return "text-trust-high";
  if (score >= 50) return "text-trust-medium";
  return "text-trust-low";
}

/**
 * Get the color class for an investigation status.
 */
export function getStatusColor(status: InvestigationStatus): string {
  const map: Record<InvestigationStatus, string> = {
    open: "text-status-open",
    in_progress: "text-status-in-progress",
    under_review: "text-status-in-progress",
    resolved: "text-status-resolved",
    escalated: "text-status-escalated",
    closed: "text-muted-foreground",
  };
  return map[status];
}

/**
 * Get the color class for an evidence status.
 */
export function getEvidenceStatusColor(status: EvidenceStatus): string {
  const map: Record<EvidenceStatus, string> = {
    verified: "text-evidence-verified",
    pending: "text-evidence-pending",
    disputed: "text-evidence-disputed",
    rejected: "text-destructive",
  };
  return map[status];
}

/**
 * Format a confidence score as a labeled percentage.
 */
export function formatConfidence(confidence: number): string {
  if (confidence >= 90) return "Very High";
  if (confidence >= 75) return "High";
  if (confidence >= 50) return "Moderate";
  if (confidence >= 25) return "Low";
  return "Very Low";
}
