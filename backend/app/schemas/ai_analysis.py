"""
Sentinel Backend - AIAnalysis Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from app.core.constants import Status


class AIAnalysisBase(BaseModel):
    """Base AI analysis schema."""
    type: str = Field(..., min_length=1, max_length=50)
    status: Status = Status.PENDING
    input_data: Optional[dict] = None
    output_data: Optional[dict] = None
    processing_time: Optional[float] = Field(None, ge=0)
    model_used: Optional[str] = Field(None, max_length=100)


class AIAnalysisCreate(AIAnalysisBase):
    """Schema for creating an AI analysis."""
    pass


class AIAnalysisUpdate(BaseModel):
    """Schema for updating an AI analysis."""
    status: Optional[Status] = None
    output_data: Optional[dict] = None
    processing_time: Optional[float] = Field(None, ge=0)
    model_used: Optional[str] = Field(None, max_length=100)


class AIAnalysisResponse(AIAnalysisBase):
    """Schema for AI analysis response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class AIAnalysisListResponse(BaseModel):
    """Schema for AI analysis list response."""
    items: list[AIAnalysisResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
