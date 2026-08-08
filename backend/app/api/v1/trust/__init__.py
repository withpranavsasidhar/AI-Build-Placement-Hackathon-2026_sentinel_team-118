"""
Sentinel Backend - Trust Router
Trust intelligence endpoints
"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.core.dependencies import get_db_session
from app.schemas.trust_intelligence import TrustScoreRequest, TrustScoreResponse, TrustHistoryResponse
from app.services.trust_intelligence import TrustIntelligenceService
from app.core.logging import get_logger

logger = get_logger(__name__)
router = APIRouter(prefix="/trust", tags=["Trust"])


@router.post("/calculate", response_model=TrustScoreResponse)
async def calculate_trust_score(
    request: TrustScoreRequest,
    db: Session = Depends(get_db_session)
):
    """Calculate trust score for a product (placeholder)."""
    service = TrustIntelligenceService(db)
    result = service.calculate_trust_score(request.product_id, request.review_ids)
    return result


@router.get("/history/{product_id}", response_model=TrustHistoryResponse)
async def get_trust_history(
    product_id: str,
    db: Session = Depends(get_db_session)
):
    """Get trust score history (placeholder)."""
    service = TrustIntelligenceService(db)
    result = service.get_trust_history(product_id)
    return result


@router.get("/health")
async def health_check():
    """Health check endpoint for trust router (public)."""
    logger.info("Trust health check")
    return {"status": "healthy", "service": "trust"}
