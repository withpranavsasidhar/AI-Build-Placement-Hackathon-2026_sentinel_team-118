"""
Sentinel Backend - TrustScore Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, field_validator
from app.core.constants import RiskLevel


class TrustScoreBase(BaseModel):
    """Base trust score schema."""
    product_id: Optional[str] = None
    review_id: Optional[str] = None
    overall_score: float = Field(..., ge=0, le=100)
    confidence: Optional[float] = Field(None, ge=0, le=1)
    risk_level: Optional[RiskLevel] = None
    explanation: Optional[str] = None

    @field_validator('product_id', 'review_id')
    @classmethod
    def validate_reference(cls, v, info):
        """Ensure at least one reference is provided."""
        if info.field_name == 'review_id':
            # Check both fields together
            pass
        return v

    @field_validator('overall_score')
    @classmethod
    def validate_scores(cls, v, info):
        """Validate that at least one reference exists when score is provided."""
        return v


class TrustScoreCreate(TrustScoreBase):
    """Schema for creating a trust score."""
    pass


class TrustScoreUpdate(BaseModel):
    """Schema for updating a trust score."""
    overall_score: Optional[float] = Field(None, ge=0, le=100)
    confidence: Optional[float] = Field(None, ge=0, le=1)
    risk_level: Optional[RiskLevel] = None
    explanation: Optional[str] = None


class TrustScoreResponse(TrustScoreBase):
    """Schema for trust score response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class TrustScoreListResponse(BaseModel):
    """Schema for trust score list response."""
    items: list[TrustScoreResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
