"""
Sentinel Backend - Investigation Service
Business logic for investigation operations
"""
from sqlalchemy.orm import Session
from app.repositories.investigation import InvestigationRepository
from app.repositories.evidence import EvidenceRepository
from app.core.logging import get_logger

logger = get_logger(__name__)


class InvestigationService:
    """
    Service for investigation business logic.
    """

    def __init__(self, db: Session):
        """
        Initialize investigation service.

        Args:
            db: Database session
        """
        self.db = db
        self.repository = InvestigationRepository(db)
        self.evidence_repository = EvidenceRepository(db)

    # Implementation to be added in Phase 16
