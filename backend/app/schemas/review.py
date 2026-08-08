"""
Sentinel Backend - Review Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, field_validator
from app.core.constants import Status


class ReviewBase(BaseModel):
    """Base review schema."""
    product_id: str
    review_text: str = Field(..., min_length=1)
    rating: Optional[int] = Field(None, ge=1, le=5)
    language: Optional[str] = Field(None, max_length=10)
    source: Optional[str] = Field(None, max_length=100)
    status: Status = Status.ACTIVE


class ReviewCreate(ReviewBase):
    """Schema for creating a review."""
    pass


class ReviewUpdate(BaseModel):
    """Schema for updating a review."""
    review_text: Optional[str] = Field(None, min_length=1)
    rating: Optional[int] = Field(None, ge=1, le=5)
    language: Optional[str] = Field(None, max_length=10)
    source: Optional[str] = Field(None, max_length=100)
    status: Optional[Status] = None


class ReviewResponse(ReviewBase):
    """Schema for review response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class ReviewListResponse(BaseModel):
    """Schema for review list response."""
    items: list[ReviewResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
