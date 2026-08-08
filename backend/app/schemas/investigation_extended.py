"""
Sentinel Backend - Investigation Schemas
"""
from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, Field
from app.core.constants import InvestigationStatus, Priority, RiskLevel


class InvestigationCreateRequest(BaseModel):
    """Schema for creating investigation."""
    title: str = Field(..., min_length=1, max_length=255)
    description: str = Field(..., min_length=1, max_length=2000)
    priority: Priority
    product_id: str
    assigned_to: Optional[str] = None


class InvestigationUpdateRequest(BaseModel):
    """Schema for updating investigation."""
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = Field(None, min_length=1, max_length=2000)
    status: Optional[InvestigationStatus] = None
    priority: Optional[Priority] = None
    risk_level: Optional[RiskLevel] = None
    assigned_to: Optional[str] = None


class InvestigationResponse(BaseModel):
    """Schema for investigation response."""
    id: str
    case_number: str
    title: str
    description: str
    status: InvestigationStatus
    priority: Priority
    risk_level: RiskLevel
    assigned_to: Optional[str]
    product_id: str
    trust_score: Optional[int]
    created_at: datetime
    updated_at: datetime