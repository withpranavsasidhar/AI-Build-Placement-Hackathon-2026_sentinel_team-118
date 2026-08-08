"""
Sentinel Backend - Analytics Schemas
"""
from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, Field


class AnalyticsRequest(BaseModel):
    """Schema for analytics request."""
    start_date: str
    end_date: str
    marketplace: Optional[str] = None
    brand: Optional[str] = None
    category: Optional[str] = None


class AnalyticsResponse(BaseModel):
    """Schema for analytics response."""
    total_products: int
    total_reviews: int
    total_investigations: int
    avg_trust_score: float
    risk_distribution: dict
    marketplace_breakdown: dict
    trend_data: List[dict]


class ReportRequest(BaseModel):
    """Schema for report generation request."""
    report_type: str = Field(..., description="Type of report: summary, detailed, risk")
    filters: Optional[dict] = None
    format: str = Field(default="json", description="Output format: json, pdf, csv")


class ReportResponse(BaseModel):
    """Schema for report response."""
    report_id: str
    status: str
    download_url: Optional[str]
    generated_at: datetime
    expires_at: Optional[datetime]