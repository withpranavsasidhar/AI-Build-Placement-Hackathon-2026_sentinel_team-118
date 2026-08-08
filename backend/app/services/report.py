"""
Sentinel Backend - Report Service
Business logic for report operations
"""
from sqlalchemy.orm import Session
from app.repositories.report import ReportRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class ReportService:
    """
    Service for report business logic.
    """

    def __init__(self, db: Session):
        """
        Initialize report service.

        Args:
            db: Database session
        """
        self.db = db
        self.repository = ReportRepository(db)

    # Implementation to be added in Phase 16
