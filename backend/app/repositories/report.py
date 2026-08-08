"""
Sentinel Backend - Report Repository
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from app.models.report import Report
from app.repositories.base import BaseRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class ReportRepository(BaseRepository[Report]):
    """
    Repository for Report model operations.
    """

    def __init__(self, db: Session):
        """
        Initialize report repository.

        Args:
            db: Database session
        """
        super().__init__(Report, db)

    def get_by_generated_by(self, generated_by: str, skip: int = 0, limit: int = 100) -> List[Report]:
        """
        Get reports by generator.

        Args:
            generated_by: User ID
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Report]: List of report instances
        """
        return self.db.query(Report).filter(
            Report.generated_by == generated_by
        ).offset(skip).limit(limit).all()

    def get_by_type(self, type: str, skip: int = 0, limit: int = 100) -> List[Report]:
        """
        Get reports by type.

        Args:
            type: Report type
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Report]: List of report instances
        """
        return self.db.query(Report).filter(
            Report.type == type
        ).offset(skip).limit(limit).all()
