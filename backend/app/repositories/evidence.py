"""
Sentinel Backend - Evidence Repository
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from app.models.evidence import Evidence
from app.repositories.base import BaseRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class EvidenceRepository(BaseRepository[Evidence]):
    """
    Repository for Evidence model operations.
    """

    def __init__(self, db: Session):
        """
        Initialize evidence repository.

        Args:
            db: Database session
        """
        super().__init__(Evidence, db)

    def get_by_investigation(self, investigation_id: str, skip: int = 0, limit: int = 100) -> List[Evidence]:
        """
        Get evidence by investigation.

        Args:
            investigation_id: Investigation ID
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Evidence]: List of evidence instances
        """
        return self.db.query(Evidence).filter(
            Evidence.investigation_id == investigation_id
        ).offset(skip).limit(limit).all()

    def get_by_type(self, type: str, skip: int = 0, limit: int = 100) -> List[Evidence]:
        """
        Get evidence by type.

        Args:
            type: Evidence type
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Evidence]: List of evidence instances
        """
        return self.db.query(Evidence).filter(
            Evidence.type == type
        ).offset(skip).limit(limit).all()
