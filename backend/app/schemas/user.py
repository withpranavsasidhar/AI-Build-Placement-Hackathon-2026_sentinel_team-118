"""
Sentinel Backend - User Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field
from app.core.constants import Role, Status


class UserBase(BaseModel):
    """Base user schema."""
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    role: Role = Role.VIEWER
    status: Status = Status.ACTIVE
    avatar_url: Optional[str] = Field(None, max_length=500)
    department: Optional[str] = Field(None, max_length=100)
    organization_id: Optional[str] = None


class UserCreate(UserBase):
    """Schema for creating a user."""
    password: str = Field(..., min_length=8, max_length=100)


class UserUpdate(BaseModel):
    """Schema for updating a user."""
    first_name: Optional[str] = Field(None, min_length=1, max_length=100)
    last_name: Optional[str] = Field(None, min_length=1, max_length=100)
    email: Optional[EmailStr] = None
    role: Optional[Role] = None
    status: Optional[Status] = None
    avatar_url: Optional[str] = Field(None, max_length=500)
    department: Optional[str] = Field(None, max_length=100)
    organization_id: Optional[str] = None
    last_login: Optional[datetime] = None


class UserResponse(UserBase):
    """Schema for user response."""
    id: str
    last_login: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    deleted_at: Optional[datetime] = None
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    class Config:
        from_attributes = True


class UserListResponse(BaseModel):
    """Schema for user list response."""
    items: list[UserResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
