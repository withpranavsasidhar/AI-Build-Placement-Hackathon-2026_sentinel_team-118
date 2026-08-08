"""
Sentinel Backend - Product Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from app.core.constants import Status


class ProductBase(BaseModel):
    """Base product schema."""
    name: str = Field(..., min_length=1, max_length=255)
    brand: str = Field(..., min_length=1, max_length=255)
    category: Optional[str] = Field(None, max_length=100)
    marketplace: Optional[str] = Field(None, max_length=100)
    image_url: Optional[str] = Field(None, max_length=500)
    description: Optional[str] = None
    status: Status = Status.ACTIVE


class ProductCreate(ProductBase):
    """Schema for creating a product."""
    pass


class ProductUpdate(BaseModel):
    """Schema for updating a product."""
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    brand: Optional[str] = Field(None, min_length=1, max_length=255)
    category: Optional[str] = Field(None, max_length=100)
    marketplace: Optional[str] = Field(None, max_length=100)
    image_url: Optional[str] = Field(None, max_length=500)
    description: Optional[str] = None
    status: Optional[Status] = None


class ProductResponse(ProductBase):
    """Schema for product response."""
    id: str
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class ProductListResponse(BaseModel):
    """Schema for product list response."""
    items: list[ProductResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
