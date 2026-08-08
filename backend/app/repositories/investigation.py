"""
Sentinel Backend - Investigation Repository
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from app.models.investigation import Investigation
from app.repositories.base import BaseRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class InvestigationRepository(BaseRepository[Investigation]):
    """
    Repository for Investigation model operations.
    """

    def __init__(self, db: Session):
        """
        Initialize investigation repository.

        Args:
            db: Database session
        """
        super().__init__(Investigation, db)

    def get_by_case_number(self, case_number: str) -> Optional[Investigation]:
        """
        Get investigation by case number.

        Args:
            case_number: Investigation case number

        Returns:
            Optional[Investigation]: Investigation instance or None
        """
        return self.db.query(Investigation).filter(
            Investigation.case_number == case_number
        ).first()

    def get_by_assigned_user(self, assigned_to: str, skip: int = 0, limit: int = 100) -> List[Investigation]:
        """
        Get investigations by assigned user.

        Args:
            assigned_to: User ID
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Investigation]: List of investigation instances
        """
        return self.db.query(Investigation).filter(
            Investigation.assigned_to == assigned_to
        ).offset(skip).limit(limit).all()

    def get_by_status(self, status: str, skip: int = 0, limit: int = 100) -> List[Investigation]:
        """
        Get investigations by status.

        Args:
            status: Investigation status
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Investigation]: List of investigation instances
        """
        return self.db.query(Investigation).filter(
            Investigation.status == status
        ).offset(skip).limit(limit).all()
