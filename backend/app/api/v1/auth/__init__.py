"""
Sentinel Backend - Auth Router
Authentication endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.dependencies import get_db_session, get_current_user_id
from app.schemas.auth import (
    RegisterRequest,
    RegisterResponse,
    LoginRequest,
    LoginResponse,
    TokenResponse,
    RefreshTokenRequest,
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    ResetPasswordRequest,
    ResetPasswordResponse,
    VerifyEmailRequest,
    VerifyEmailResponse,
)
from app.services.authentication import AuthenticationService
from app.services.user import UserService
from app.core.logging import get_logger

logger = get_logger(__name__)
router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=RegisterResponse, status_code=status.HTTP_201_CREATED)
async def register(
    request: RegisterRequest,
    db: Session = Depends(get_db_session)
):
    """
    Register a new user.
    """
    auth_service = AuthenticationService(db)
    
    try:
        user_data = auth_service.register_user(
            email=request.email,
            password=request.password,
            first_name=request.first_name,
            last_name=request.last_name,
            role=request.role,
            organization_id=request.organization_id
        )
        return RegisterResponse(**user_data, message="User registered successfully")
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.post("/login", response_model=LoginResponse)
async def login(
    request: LoginRequest,
    db: Session = Depends(get_db_session)
):
    """
    Login a user and return tokens.
    """
    auth_service = AuthenticationService(db)
    
    try:
        login_data = auth_service.login_user(request.email, request.password)
        return LoginResponse(**login_data)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )


@router.post("/logout")
async def logout(user_id: str = Depends(get_current_user_id)):
    """
    Logout a user.
    """
    # Token invalidation is handled by the client
    return {"message": "Logged out successfully"}


@router.post("/refresh", response_model=TokenResponse)
async def refresh_token(
    request: RefreshTokenRequest,
    db: Session = Depends(get_db_session)
):
    """
    Refresh an access token.
    """
    auth_service = AuthenticationService(db)
    
    try:
        token_data = auth_service.refresh_token(request.refresh_token)
        return TokenResponse(**token_data)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )


@router.post("/forgot-password", response_model=ForgotPasswordResponse)
async def forgot_password(request: ForgotPasswordRequest):
    """
    Initiate password reset (mock implementation).
    """
    # Mock implementation - in production, this would send an email
    return ForgotPasswordResponse(
        message="If the email exists, a password reset link has been sent"
    )


@router.post("/reset-password", response_model=ResetPasswordResponse)
async def reset_password(
    request: ResetPasswordRequest,
    db: Session = Depends(get_db_session)
):
    """
    Reset password using token (mock implementation).
    """
    auth_service = AuthenticationService(db)
    
    if auth_service.reset_password(request.token, request.new_password):
        return ResetPasswordResponse(message="Password reset successfully")
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired token"
        )


@router.post("/verify-email", response_model=VerifyEmailResponse)
async def verify_email(
    request: VerifyEmailRequest,
    db: Session = Depends(get_db_session)
):
    """
    Verify user email (mock implementation).
    """
    auth_service = AuthenticationService(db)
    
    if auth_service.verify_email(request.token):
        return VerifyEmailResponse(message="Email verified successfully")
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired verification token"
        )


@router.get("/me")
async def get_current_user(
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db_session)
):
    """
    Get current user information.
    """
    user_service = UserService(db)
    user_data = user_service.get_current_user(user_id)
    
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user_data


@router.get("/health")
async def health_check():
    """
    Health check endpoint for auth router.
    """
    logger.info("Auth health check")
    return {"status": "healthy", "service": "auth"}
