"""
Sentinel Backend - Evidence Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class EvidenceBase(BaseModel):
    """Base evidence schema."""
    investigation_id: str
    type: str = Field(..., min_length=1, max_length=50)
    source: Optional[str] = Field(None, max_length=255)
    confidence: Optional[float] = Field(None, ge=0, le=1)
    metadata: Optional[dict] = None


class EvidenceCreate(EvidenceBase):
    """Schema for creating evidence."""
    pass


class EvidenceUpdate(BaseModel):
    """Schema for updating evidence."""
    type: Optional[str] = Field(None, min_length=1, max_length=50)
    source: Optional[str] = Field(None, max_length=255)
    confidence: Optional[float] = Field(None, ge=0, le=1)
    meta_data: Optional[dict] = None


class EvidenceResponse(EvidenceBase):
    """Schema for evidence response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class EvidenceListResponse(BaseModel):
    """Schema for evidence list response."""
    items: list[EvidenceResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
