"""
Sentinel Backend - User Repository
"""
from typing import Optional, List
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.user import User
from app.repositories.base import BaseRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class UserRepository(BaseRepository[User]):
    """
    Repository for User model operations.
    """

    def __init__(self, db: Session):
        """
        Initialize user repository.

        Args:
            db: Database session
        """
        super().__init__(User, db)

    def get_by_email(self, email: str) -> Optional[User]:
        """
        Get user by email.

        Args:
            email: User email

        Returns:
            Optional[User]: User instance or None
        """
        return self.db.query(User).filter(User.email == email).first()

    def authenticate_user(self, email: str, password: str, password_service) -> Optional[User]:
        """
        Authenticate a user by email and password.

        Args:
            email: User email
            password: Plain text password
            password_service: PasswordService instance (must have verify_password method)

        Returns:
            Optional[User]: User instance if authentication successful, None otherwise
        """
        user = self.get_by_email(email)
        if user and password_service.verify_password(password, user.password_hash):
            return user
        return None

    def update_last_login(self, user_id: str) -> Optional[User]:
        """
        Update user's last login timestamp.

        Args:
            user_id: User ID

        Returns:
            Optional[User]: Updated user instance or None
        """
        user = self.get(user_id)
        if user:
            user.last_login = datetime.utcnow()
            self.db.commit()
            self.db.refresh(user)
        return user

    def change_password(self, user_id: str, new_password_hash: str) -> Optional[User]:
        """
        Change user's password.

        Args:
            user_id: User ID
            new_password_hash: New hashed password

        Returns:
            Optional[User]: Updated user instance or None
        """
        user = self.get(user_id)
        if user:
            user.password_hash = new_password_hash
            self.db.commit()
            self.db.refresh(user)
        return user

    def get_by_organization(self, organization_id: str, skip: int = 0, limit: int = 100) -> List[User]:
        """
        Get users by organization.

        Args:
            organization_id: Organization ID
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[User]: List of user instances
        """
        return self.db.query(User).filter(
            User.organization_id == organization_id
        ).offset(skip).limit(limit).all()

    def get_by_role(self, role: str, skip: int = 0, limit: int = 100) -> List[User]:
        """
        Get users by role.

        Args:
            role: User role
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[User]: List of user instances
        """
        return self.db.query(User).filter(
            User.role == role
        ).offset(skip).limit(limit).all()
