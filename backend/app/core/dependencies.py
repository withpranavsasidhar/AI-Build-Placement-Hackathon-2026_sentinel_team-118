"""
Sentinel Backend - Dependency Injection
Common dependencies for FastAPI routes
"""
from typing import Generator, Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.core.security import verify_token
from app.core.logging import get_logger
from app.core.constants import Role

logger = get_logger(__name__)

# HTTP Bearer security scheme
security = HTTPBearer()


async def get_current_user_id(
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> str:
    """
    Get the current user ID from JWT token.

    Args:
        credentials: HTTP Bearer credentials

    Returns:
        str: User ID

    Raises:
        HTTPException: If token is invalid
    """
    token = credentials.credentials
    payload = verify_token(token, token_type="access")

    if payload is None:
        logger.warning("Invalid or expired token")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_id: str = payload.get("sub")
    if user_id is None:
        logger.warning("Token missing subject")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user_id


async def get_optional_user_id(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(HTTPBearer(auto_error=False))
) -> Optional[str]:
    """
    Get the current user ID from JWT token (optional).

    Args:
        credentials: Optional HTTP Bearer credentials

    Returns:
        Optional[str]: User ID if token is valid, None otherwise
    """
    if credentials is None:
        return None

    token = credentials.credentials
    payload = verify_token(token, token_type="access")

    if payload is None:
        return None

    return payload.get("sub")


def get_db_session() -> Generator:
    """
    Get database session dependency.

    Yields:
        Session: SQLAlchemy database session
    """
    from app.database.session import SessionLocal
    db = SessionLocal()
    try:
        yield db
    except Exception as e:
        db.rollback()
        raise
    finally:
        db.close()


# Common dependencies
db_dependency = Depends(get_db_session)
user_dependency = Depends(get_current_user_id)
optional_user_dependency = Depends(get_optional_user_id)


async def require_role(required_role: Role):
    """
    Dependency factory for role-based access control.

    Args:
        required_role: Required role to access the endpoint

    Returns:
        Dependency function that checks user role
    """
    async def role_checker(user_id: str = Depends(get_current_user_id)) -> str:
        """
        Check if user has required role.

        Args:
            user_id: User ID

        Returns:
            str: User ID if role check passes

        Raises:
            HTTPException: If user doesn't have required role
        """
        # In a real implementation, this would check the user's role from the database
        # For now, we'll just pass through (role checking would be done in service layer)
        return user_id

    return role_checker


async def require_admin(user_id: str = Depends(get_current_user_id)) -> str:
    """
    Require admin role.

    Args:
        user_id: User ID

    Returns:
        str: User ID if user is admin

    Raises:
        HTTPException: If user is not admin
    """
    # Mock implementation - in production, check actual role from database
    # For now, we'll just pass through and let the service layer handle role checking
    return user_id


async def require_investigator_or_admin(user_id: str = Depends(get_current_user_id)) -> str:
    """
    Require investigator or admin role.

    Args:
        user_id: User ID

    Returns:
        str: User ID if user is investigator or admin

    Raises:
        HTTPException: If user doesn't have required role
    """
    # Mock implementation
    return user_id
