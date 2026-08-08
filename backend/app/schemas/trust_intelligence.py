"""
Sentinel Backend - Trust Intelligence Schemas
"""
from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, Field
from app.core.constants import RiskLevel, Status


class TrustScoreRequest(BaseModel):
    """Schema for trust score calculation request."""
    product_id: str
    review_ids: Optional[List[str]] = None
    factors: Optional[List[str]] = None


class TrustScoreResponse(BaseModel):
    """Schema for trust score response."""
    trust_score_id: str
    product_id: str
    overall_score: int = Field(..., ge=0, le=100)
    confidence: float = Field(..., ge=0, le=1)
    risk_level: RiskLevel
    components: dict
    explanation: str
    recommendation: str
    created_at: datetime


class TrustHistoryResponse(BaseModel):
    """Schema for trust history response."""
    product_id: str
    scores: List[dict]
    average_score: float
    trend: str