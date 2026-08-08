"""
Sentinel Backend - Trust Repository
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from app.models.trust_score import TrustScore
from app.repositories.base import BaseRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class TrustRepository(BaseRepository[TrustScore]):
    """
    Repository for TrustScore model operations.
    """

    def __init__(self, db: Session):
        """
        Initialize trust repository.

        Args:
            db: Database session
        """
        super().__init__(TrustScore, db)

    def get_by_product(self, product_id: str, skip: int = 0, limit: int = 100) -> List[TrustScore]:
        """
        Get trust scores by product.

        Args:
            product_id: Product ID
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[TrustScore]: List of trust score instances
        """
        return self.db.query(TrustScore).filter(
            TrustScore.product_id == product_id
        ).offset(skip).limit(limit).all()

    def get_by_review(self, review_id: str, skip: int = 0, limit: int = 100) -> List[TrustScore]:
        """
        Get trust scores by review.

        Args:
            review_id: Review ID
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[TrustScore]: List of trust score instances
        """
        return self.db.query(TrustScore).filter(
            TrustScore.review_id == review_id
        ).offset(skip).limit(limit).all()
