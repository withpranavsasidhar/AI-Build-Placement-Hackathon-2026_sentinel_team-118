"""
Sentinel Backend - Product Analysis Schemas
"""
from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, Field
from app.core.constants import RiskLevel, Status


class ProductUploadRequest(BaseModel):
    """Schema for product image upload."""
    file_name: str = Field(..., min_length=1, max_length=255)
    file_size: int = Field(..., gt=0)
    content_type: str = Field(..., pattern=r"^(image/(png|jpeg|jpg|webp))$")
    marketplace: str = Field(..., min_length=1, max_length=100)
    product_url: Optional[str] = None
    product_name: str = Field(..., min_length=1, max_length=255)
    brand: str = Field(..., min_length=1, max_length=255)
    category: Optional[str] = None


class ProductAnalysisRequest(BaseModel):
    """Schema for product analysis request."""
    product_id: str
    analysis_type: str = Field(default="full", description="Type of analysis: full, quick, deep")
    options: Optional[dict] = None


class ProductFilterRequest(BaseModel):
    """Schema for product filtering."""
    marketplace: Optional[str] = None
    brand: Optional[str] = None
    category: Optional[str] = None
    status: Optional[str] = None
    risk_level: Optional[str] = None
    min_trust_score: Optional[int] = Field(None, ge=0, le=100)
    max_trust_score: Optional[int] = Field(None, ge=0, le=100)
    skip: int = Field(0, ge=0)
    limit: int = Field(100, ge=1, le=100)


class ProductEvidenceResponse(BaseModel):
    """Schema for product evidence."""
    type: str
    description: str
    confidence: float = Field(..., ge=0, le=1)
    metadata: Optional[dict] = None


class ProductTrustResponse(BaseModel):
    """Schema for product trust score."""
    overall_score: int = Field(..., ge=0, le=100)
    confidence: float = Field(..., ge=0, le=1)
    risk_level: RiskLevel
    components: dict
    explanation: str


class ProductAnalysisResponse(BaseModel):
    """Schema for product analysis response."""
    analysis_id: str
    product_id: str
    status: Status
    trust_score: ProductTrustResponse
    evidence: List[ProductEvidenceResponse]
    summary: str
    recommendation: str
    processing_time: float
    created_at: datetime
    completed_at: Optional[datetime] = None
    metadata: Optional[dict] = None


class ProductHistoryResponse(BaseModel):
    """Schema for product history."""
    product_id: str
    analyses: List[ProductAnalysisResponse]
    total_analyses: int


class ProductDetailsResponse(BaseModel):
    """Schema for product details."""
    id: str
    name: str
    brand: str
    category: Optional[str]
    marketplace: str
    image_url: Optional[str]
    description: Optional[str]
    status: Status
    latest_analysis: Optional[ProductAnalysisResponse]
    created_at: datetime
    updated_at: datetime


class AnalysisStatusResponse(BaseModel):
    """Schema for analysis status."""
    analysis_id: str
    status: Status
    progress: int = Field(..., ge=0, le=100)
    current_step: str
    estimated_time_remaining: Optional[int] = None
    created_at: datetime
