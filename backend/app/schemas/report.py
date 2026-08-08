"""
Sentinel Backend - Report Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from app.core.constants import Status


class ReportBase(BaseModel):
    """Base report schema."""
    title: str = Field(..., min_length=1, max_length=255)
    type: str = Field(..., min_length=1, max_length=50)
    generated_by: Optional[str] = None
    status: Status = Status.PENDING
    file_path: Optional[str] = Field(None, max_length=500)


class ReportCreate(ReportBase):
    """Schema for creating a report."""
    pass


class ReportUpdate(BaseModel):
    """Schema for updating a report."""
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    status: Optional[Status] = None
    file_path: Optional[str] = Field(None, max_length=500)


class ReportResponse(ReportBase):
    """Schema for report response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class ReportListResponse(BaseModel):
    """Schema for report list response."""
    items: list[ReportResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
