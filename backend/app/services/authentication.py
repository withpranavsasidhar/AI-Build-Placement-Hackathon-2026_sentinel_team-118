"""
Sentinel Backend - Authentication Service
Business logic for authentication operations
"""
from datetime import datetime, timedelta
from typing import Optional
from sqlalchemy.orm import Session
from app.repositories.user import UserRepository
from app.services.token import TokenService
from app.services.password import PasswordService
from app.services.user_store import get_user_store
from app.core.constants import Status
from app.core.logging import get_logger
import uuid

logger = get_logger(__name__)

class AuthenticationService:
    """
    Service for authentication business logic.
    """

    def __init__(self, db: Session):
        """
        Initialize authentication service.

        Args:
            db: Database session
        """
        self.db = db
        self.repository = UserRepository(db)
        self.token_service = TokenService()
        self.password_service = PasswordService()
        self.users_store = get_user_store()

    def register_user(
        self,
        email: str,
        password: str,
        first_name: str,
        last_name: str,
        role: str,
        organization_id: Optional[str] = None
    ) -> dict:
        """
        Register a new user.

        Args:
            email: User email
            password: Plain text password
            first_name: User first name
            last_name: User last name
            role: User role
            organization_id: Optional organization ID

        Returns:
            dict: Created user data

        Raises:
            ValueError: If email already exists
        """
        # Check if email already exists in store
        if email in self.users_store:
            raise ValueError("Email already registered")

        # Hash password
        password_hash = self.password_service.hash_password(password)

        # Create user in store
        user_id = str(uuid.uuid4())
        user_data = {
            "id": user_id,
            "email": email,
            "password_hash": password_hash,
            "first_name": first_name,
            "last_name": last_name,
            "role": role,
            "status": Status.ACTIVE,
            "organization_id": organization_id,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
        }

        self.users_store[email] = user_data

        return {
            "id": user_id,
            "email": email,
            "first_name": first_name,
            "last_name": last_name,
            "role": role,
            "status": Status.ACTIVE,
        }

    def login_user(self, email: str, password: str) -> dict:
        """
        Authenticate a user and return tokens.

        Args:
            email: User email
            password: Plain text password

        Returns:
            dict: Tokens and user data

        Raises:
            ValueError: If authentication fails
        """
        # Get user from store
        user_data = self.users_store.get(email)
        if not user_data:
            raise ValueError("Invalid email or password")

        # Verify password
        if not self.password_service.verify_password(password, user_data["password_hash"]):
            raise ValueError("Invalid email or password")

        # Check if user is active
        if user_data["status"] != Status.ACTIVE:
            raise ValueError("User account is not active")

        # Generate tokens
        access_token = self.token_service.create_access_token(
            user_data["id"],
            additional_claims={
                "email": user_data["email"],
                "role": user_data["role"],
                "first_name": user_data["first_name"],
                "last_name": user_data["last_name"],
            }
        )
        refresh_token = self.token_service.create_refresh_token(user_data["id"])

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": {
                "id": user_data["id"],
                "email": user_data["email"],
                "first_name": user_data["first_name"],
                "last_name": user_data["last_name"],
                "role": user_data["role"],
            },
        }

    def refresh_token(self, refresh_token: str) -> dict:
        """
        Refresh an access token.

        Args:
            refresh_token: Refresh token

        Returns:
            dict: New access token

        Raises:
            ValueError: If refresh token is invalid
        """
        # Verify refresh token
        payload = self.token_service.verify_refresh_token(refresh_token)
        if not payload:
            raise ValueError("Invalid refresh token")

        user_id = payload.get("sub")
        
        # Find user by ID in store
        user_data = None
        for email, data in self.users_store.items():
            if data["id"] == user_id:
                user_data = data
                break

        if not user_data or user_data["status"] != Status.ACTIVE:
            raise ValueError("User not found or inactive")

        # Generate new access token
        access_token = self.token_service.create_access_token(
            user_id,
            additional_claims={
                "email": user_data["email"],
                "role": user_data["role"],
                "first_name": user_data["first_name"],
                "last_name": user_data["last_name"],
            }
        )

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "expires_in": self.token_service.get_token_expiry(),
        }

    def verify_email(self, token: str) -> bool:
        """
        Verify user email (mock implementation).

        Args:
            token: Verification token

        Returns:
            bool: True if verification successful
        """
        # Mock implementation - in production, this would verify a token
        # sent via email
        return True

    def reset_password(self, token: str, new_password: str) -> bool:
        """
        Reset user password (mock implementation).

        Args:
            token: Password reset token
            new_password: New plain text password

        Returns:
            bool: True if password reset successful
        """
        # Mock implementation - in production, this would verify a token
        # sent via email and reset the password
        return True

    def logout_user(self, user_id: str) -> bool:
        """
        Logout a user (token invalidation handled by client).

        Args:
            user_id: User ID

        Returns:
            bool: True if logout successful
        """
        # In a production system, this would invalidate the token
        # For now, we just log the action
        logger.info(f"User {user_id} logged out")
        return True
