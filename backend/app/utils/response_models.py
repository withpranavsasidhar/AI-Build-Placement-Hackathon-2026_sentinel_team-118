"""
Sentinel Backend - Response Models
Standard API response models
"""
from typing import Generic, TypeVar, Optional, Any
from pydantic import BaseModel, Field


T = TypeVar("T")


class APIResponse(BaseModel, Generic[T]):
    """
    Standard API response wrapper.
    """
    success: bool = Field(description="Request success status")
    data: Optional[T] = Field(default=None, description="Response data")
    message: Optional[str] = Field(default=None, description="Response message")
    errors: Optional[list] = Field(default=None, description="Validation errors")


class PaginatedResponse(BaseModel, Generic[T]):
    """
    Paginated response wrapper.
    """
    items: list[T] = Field(description="List of items")
    total: int = Field(description="Total number of items")
    page: int = Field(description="Current page number")
    page_size: int = Field(description="Number of items per page")
    total_pages: int = Field(description="Total number of pages")


class HealthResponse(BaseModel):
    """
    Health check response.
    """
    status: str = Field(description="Service status")
    version: str = Field(description="API version")
    environment: str = Field(description="Environment")


class MessageResponse(BaseModel):
    """
    Simple message response.
    """
    message: str = Field(description="Response message")
