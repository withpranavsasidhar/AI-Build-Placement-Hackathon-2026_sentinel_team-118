"""
Sentinel Backend - Users Router
User management endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.core.dependencies import get_db_session, get_current_user_id
from app.schemas.user import UserCreate, UserUpdate, UserResponse, UserListResponse
from app.schemas.auth import ChangePasswordRequest, ChangePasswordResponse
from app.services.user import UserService
from app.core.logging import get_logger

logger = get_logger(__name__)
router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=dict)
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


@router.put("/me", response_model=dict)
async def update_current_user(
    update_data: UserUpdate,
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db_session)
):
    """
    Update current user information.
    """
    user_service = UserService(db)
    user_data = user_service.update_user(user_id, update_data.model_dump(exclude_unset=True))
    
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user_data


@router.post("/me/change-password", response_model=ChangePasswordResponse)
async def change_password(
    request: ChangePasswordRequest,
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db_session)
):
    """
    Change current user password.
    """
    user_service = UserService(db)
    
    try:
        user_service.change_password(user_id, request.current_password, request.new_password)
        return ChangePasswordResponse(message="Password changed successfully")
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.get("/{user_id}", response_model=dict)
async def get_user(
    user_id: str,
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db_session)
):
    """
    Get user by ID.
    """
    user_service = UserService(db)
    user_data = user_service.get_current_user(user_id)
    
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user_data


@router.put("/{user_id}", response_model=dict)
async def update_user(
    user_id: str,
    update_data: UserUpdate,
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db_session)
):
    """
    Update user by ID.
    """
    user_service = UserService(db)
    user_data = user_service.update_user(user_id, update_data.model_dump(exclude_unset=True))
    
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return user_data


@router.delete("/{user_id}")
async def deactivate_user(
    user_id: str,
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db_session)
):
    """
    Deactivate user by ID.
    """
    user_service = UserService(db)
    user_data = user_service.deactivate_user(user_id)
    
    if not user_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return {"message": "User deactivated successfully"}


@router.get("/", response_model=list)
async def list_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db_session)
):
    """
    List all users with pagination.
    """
    user_service = UserService(db)
    users = user_service.list_users(skip=skip, limit=limit)
    return users


@router.get("/health")
async def health_check():
    """
    Health check endpoint for users router.
    """
    logger.info("Users health check")
    return {"status": "healthy", "service": "users"}
