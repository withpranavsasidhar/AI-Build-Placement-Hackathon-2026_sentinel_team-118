"""
Sentinel Backend - Review Repository
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from app.models.review import Review
from app.repositories.base import BaseRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class ReviewRepository(BaseRepository[Review]):
    """
    Repository for Review model operations.
    """

    def __init__(self, db: Session):
        """
        Initialize review repository.

        Args:
            db: Database session
        """
        super().__init__(Review, db)

    def get_by_product(self, product_id: str, skip: int = 0, limit: int = 100) -> List[Review]:
        """
        Get reviews by product.

        Args:
            product_id: Product ID
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Review]: List of review instances
        """
        return self.db.query(Review).filter(
            Review.product_id == product_id
        ).offset(skip).limit(limit).all()

    def get_by_rating(self, rating: int, skip: int = 0, limit: int = 100) -> List[Review]:
        """
        Get reviews by rating.

        Args:
            rating: Review rating
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Review]: List of review instances
        """
        return self.db.query(Review).filter(
            Review.rating == rating
        ).offset(skip).limit(limit).all()
