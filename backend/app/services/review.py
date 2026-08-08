"""
Sentinel Backend - Review Service
Business logic for review operations
"""
from sqlalchemy.orm import Session
from app.repositories.review import ReviewRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class ReviewService:
    """
    Service for review business logic.
    """

    def __init__(self, db: Session):
        """
        Initialize review service.

        Args:
            db: Database session
        """
        self.db = db
        self.repository = ReviewRepository(db)

    # Implementation to be added in Phase 16
