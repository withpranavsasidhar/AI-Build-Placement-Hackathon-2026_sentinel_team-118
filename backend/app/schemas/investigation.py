"""
Sentinel Backend - Investigation Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from app.core.constants import InvestigationStatus, Priority, RiskLevel


class InvestigationBase(BaseModel):
    """Base investigation schema."""
    case_number: str = Field(..., min_length=1, max_length=50)
    title: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    priority: Priority = Priority.MEDIUM
    status: InvestigationStatus = InvestigationStatus.OPEN
    assigned_to: Optional[str] = None
    risk_level: Optional[RiskLevel] = None
    trust_score: Optional[float] = Field(None, ge=0, le=100)


class InvestigationCreate(InvestigationBase):
    """Schema for creating an investigation."""
    pass


class InvestigationUpdate(BaseModel):
    """Schema for updating an investigation."""
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    priority: Optional[Priority] = None
    status: Optional[InvestigationStatus] = None
    assigned_to: Optional[str] = None
    risk_level: Optional[RiskLevel] = None
    trust_score: Optional[float] = Field(None, ge=0, le=100)


class InvestigationResponse(InvestigationBase):
    """Schema for investigation response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class InvestigationListResponse(BaseModel):
    """Schema for investigation list response."""
    items: list[InvestigationResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
