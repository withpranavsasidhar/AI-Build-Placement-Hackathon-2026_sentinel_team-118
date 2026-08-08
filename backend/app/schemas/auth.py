"""
Sentinel Backend - Authentication Schemas
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field, field_validator
from app.core.constants import Role, Status


class RegisterRequest(BaseModel):
    """Schema for user registration."""
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=50)
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    role: Role = Role.VIEWER
    organization_id: Optional[str] = None


class RegisterResponse(BaseModel):
    """Schema for registration response."""
    id: str
    email: str
    first_name: str
    last_name: str
    role: Role
    status: Status
    message: str = "User registered successfully"


class LoginRequest(BaseModel):
    """Schema for user login."""
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    """Schema for login response."""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: dict


class TokenResponse(BaseModel):
    """Schema for token response."""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class RefreshTokenRequest(BaseModel):
    """Schema for refresh token request."""
    refresh_token: str


class ForgotPasswordRequest(BaseModel):
    """Schema for forgot password request."""
    email: EmailStr


class ForgotPasswordResponse(BaseModel):
    """Schema for forgot password response."""
    message: str


class ResetPasswordRequest(BaseModel):
    """Schema for reset password request."""
    token: str
    new_password: str = Field(..., min_length=6, max_length=50)


class ResetPasswordResponse(BaseModel):
    """Schema for reset password response."""
    message: str


class VerifyEmailRequest(BaseModel):
    """Schema for email verification request."""
    token: str


class VerifyEmailResponse(BaseModel):
    """Schema for email verification response."""
    message: str


class ChangePasswordRequest(BaseModel):
    """Schema for change password request."""
    current_password: str
    new_password: str = Field(..., min_length=6, max_length=50)


class ChangePasswordResponse(BaseModel):
    """Schema for change password response."""
    message: str
