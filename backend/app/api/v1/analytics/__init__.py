"""
Sentinel Backend - Analytics Router
Analytics and reports endpoints
"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.core.dependencies import get_db_session
from app.schemas.analytics_extended import AnalyticsRequest, AnalyticsResponse, ReportRequest, ReportResponse
from app.services.analytics_service import AnalyticsService
from app.core.logging import get_logger

logger = get_logger(__name__)
router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.post("/generate", response_model=AnalyticsResponse)
async def get_analytics(
    request: AnalyticsRequest,
    db: Session = Depends(get_db_session)
):
    """Get analytics data (placeholder)."""
    service = AnalyticsService(db)
    result = service.get_analytics(request.start_date, request.end_date, request.filters)
    return result


@router.post("/reports", response_model=ReportResponse)
async def generate_report(
    request: ReportRequest,
    db: Session = Depends(get_db_session)
):
    """Generate a report (placeholder)."""
    service = AnalyticsService(db)
    result = service.generate_report(request.report_type, request.filters, request.format)
    return result


@router.get("/health")
async def health_check():
    """Health check endpoint for analytics router (public)."""
    logger.info("Analytics health check")
    return {"status": "healthy", "service": "analytics"}