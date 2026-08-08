"""
Sentinel Backend - Analytics Repository
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from app.models.trust_score import TrustScore
from app.repositories.base import BaseRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class AnalyticsRepository(BaseRepository[TrustScore]):
    """
    Repository for analytics operations using TrustScore model.
    """

    def __init__(self, db: Session):
        """
        Initialize analytics repository.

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

    def get_by_risk_level(self, risk_level: str, skip: int = 0, limit: int = 100) -> List[TrustScore]:
        """
        Get trust scores by risk level.

        Args:
            risk_level: Risk level
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[TrustScore]: List of trust score instances
        """
        return self.db.query(TrustScore).filter(
            TrustScore.risk_level == risk_level
        ).offset(skip).limit(limit).all()
