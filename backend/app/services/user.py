"""
Sentinel Backend - User Service
Business logic for user operations
"""
from typing import Optional, List
from datetime import datetime
from sqlalchemy.orm import Session
from app.repositories.user import UserRepository
from app.services.password import PasswordService
from app.services.user_store import get_user_store
from app.core.logging import get_logger

logger = get_logger(__name__)

class UserService:
    """
    Service for user business logic.
    """

    def __init__(self, db: Session):
        """
        Initialize user service.

        Args:
            db: Database session
        """
        self.db = db
        self.repository = UserRepository(db)
        self.password_service = PasswordService()
        self.users_store = get_user_store()

    def get_current_user(self, user_id: str) -> Optional[dict]:
        """
        Get current user by ID.

        Args:
            user_id: User ID

        Returns:
            Optional[dict]: User data or None
        """
        # Find user in store
        for email, user_data in self.users_store.items():
            if user_data["id"] == user_id:
                return {
                    "id": user_data["id"],
                    "email": user_data["email"],
                    "first_name": user_data["first_name"],
                    "last_name": user_data["last_name"],
                    "role": user_data["role"],
                    "status": user_data["status"],
                    "avatar_url": user_data.get("avatar_url"),
                    "department": user_data.get("department"),
                    "organization_id": user_data.get("organization_id"),
                    "last_login": user_data.get("last_login"),
                    "created_at": user_data["created_at"],
                    "updated_at": user_data["updated_at"],
                }
        return None

    def update_user(self, user_id: str, update_data: dict) -> Optional[dict]:
        """
        Update user information.

        Args:
            user_id: User ID
            update_data: Data to update

        Returns:
            Optional[dict]: Updated user data or None
        """
        # Find and update user in store
        for email, user_data in self.users_store.items():
            if user_data["id"] == user_id:
                user_data.update(update_data)
                user_data["updated_at"] = datetime.utcnow()
                return {
                    "id": user_data["id"],
                    "email": user_data["email"],
                    "first_name": user_data["first_name"],
                    "last_name": user_data["last_name"],
                    "role": user_data["role"],
                    "status": user_data["status"],
                    "avatar_url": user_data.get("avatar_url"),
                    "department": user_data.get("department"),
                    "organization_id": user_data.get("organization_id"),
                }
        return None

    def deactivate_user(self, user_id: str) -> Optional[dict]:
        """
        Deactivate a user.

        Args:
            user_id: User ID

        Returns:
            Optional[dict]: Updated user data or None
        """
        return self.update_user(user_id, {"status": "inactive"})

    def change_password(self, user_id: str, current_password: str, new_password: str) -> bool:
        """
        Change user password.

        Args:
            user_id: User ID
            current_password: Current plain text password
            new_password: New plain text password

        Returns:
            bool: True if password changed successfully

        Raises:
            ValueError: If current password is invalid
        """
        # Find user in store
        for email, user_data in self.users_store.items():
            if user_data["id"] == user_id:
                # Verify current password
                if not self.password_service.verify_password(current_password, user_data["password_hash"]):
                    raise ValueError("Current password is incorrect")

                # Hash new password
                new_password_hash = self.password_service.hash_password(new_password)

                # Update password
                user_data["password_hash"] = new_password_hash
                user_data["updated_at"] = datetime.utcnow()
                return True
        
        raise ValueError("User not found")

    def list_users(self, skip: int = 0, limit: int = 100) -> List[dict]:
        """
        List all users with pagination.

        Args:
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[dict]: List of user data
        """
        users = list(self.users_store.values())[skip:skip+limit]
        return [
            {
                "id": user["id"],
                "email": user["email"],
                "first_name": user["first_name"],
                "last_name": user["last_name"],
                "role": user["role"],
                "status": user["status"],
                "department": user.get("department"),
                "organization_id": user.get("organization_id"),
                "created_at": user["created_at"],
            }
            for user in users
        ]
