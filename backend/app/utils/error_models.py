"""
Sentinel Backend - Error Models
Standard error response models
"""
from typing import Optional, List, Any
from pydantic import BaseModel, Field


class ErrorDetail(BaseModel):
    """
    Detailed error information.
    """
    field: Optional[str] = Field(default=None, description="Field that caused the error")
    message: str = Field(description="Error message")
    code: Optional[str] = Field(default=None, description="Error code")


class ErrorResponse(BaseModel):
    """
    Standard error response.
    """
    success: bool = Field(default=False, description="Request success status")
    error: str = Field(description="Error type")
    message: str = Field(description="Error message")
    details: Optional[List[ErrorDetail]] = Field(default=None, description="Detailed error information")
    path: Optional[str] = Field(default=None, description="Request path")
    timestamp: Optional[str] = Field(default=None, description="Error timestamp")


class ValidationErrorResponse(BaseModel):
    """
    Validation error response.
    """
    success: bool = Field(default=False, description="Request success status")
    error: str = Field(default="validation_error", description="Error type")
    message: str = Field(description="Error message")
    errors: List[ErrorDetail] = Field(description="Validation errors")
