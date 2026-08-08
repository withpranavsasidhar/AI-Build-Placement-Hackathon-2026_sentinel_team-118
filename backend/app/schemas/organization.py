"""
Sentinel Backend - Organization Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class OrganizationBase(BaseModel):
    """Base organization schema."""
    name: str = Field(..., min_length=1, max_length=255)
    slug: str = Field(..., min_length=1, max_length=100)
    logo: Optional[str] = Field(None, max_length=500)
    industry: Optional[str] = Field(None, max_length=100)
    timezone: str = Field(default="UTC", max_length=50)
    settings: Optional[dict] = None


class OrganizationCreate(OrganizationBase):
    """Schema for creating an organization."""
    pass


class OrganizationUpdate(BaseModel):
    """Schema for updating an organization."""
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    slug: Optional[str] = Field(None, min_length=1, max_length=100)
    logo: Optional[str] = Field(None, max_length=500)
    industry: Optional[str] = Field(None, max_length=100)
    timezone: Optional[str] = Field(None, max_length=50)
    settings: Optional[dict] = None


class OrganizationResponse(OrganizationBase):
    """Schema for organization response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class OrganizationListResponse(BaseModel):
    """Schema for organization list response."""
    items: list[OrganizationResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
