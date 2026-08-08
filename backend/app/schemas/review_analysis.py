"""
Sentinel Backend - Review Intelligence Schemas
"""
from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, Field
from app.core.constants import RiskLevel, Status


class ReviewAnalysisRequest(BaseModel):
    """Schema for review analysis request."""
    review_id: str
    analysis_type: str = Field(default="full", description="Type of analysis: full, quick, sentiment")
    options: Optional[dict] = None


class ReviewFilterRequest(BaseModel):
    """Schema for review filtering."""
    product_id: Optional[str] = None
    min_rating: Optional[int] = Field(None, ge=1, le=5)
    max_rating: Optional[int] = Field(None, ge=1, le=5)
    marketplace: Optional[str] = None
    status: Optional[str] = None
    skip: int = Field(0, ge=0)
    limit: int = Field(100, ge=1, le=100)


class ReviewAnalysisResponse(BaseModel):
    """Schema for review analysis response."""
    analysis_id: str
    review_id: str
    status: Status
    sentiment: str
    confidence: float = Field(..., ge=0, le=1)
    trust_score: int = Field(..., ge=0, le=100)
    risk_level: RiskLevel
    flags: List[str]
    summary: str
    processing_time: float
    created_at: datetime
    completed_at: Optional[datetime] = None


class ReviewListResponse(BaseModel):
    """Schema for review list response."""
    reviews: List[dict]
    total: int
    page: int
    page_size: int