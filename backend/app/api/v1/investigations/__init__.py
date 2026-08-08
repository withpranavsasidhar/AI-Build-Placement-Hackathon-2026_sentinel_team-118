"""
Sentinel Backend - Investigations Router
Investigation management endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.core.dependencies import get_db_session
from app.schemas.investigation_extended import InvestigationCreateRequest, InvestigationUpdateRequest, InvestigationResponse
from app.services.investigation_service import InvestigationService
from app.core.logging import get_logger

logger = get_logger(__name__)
router = APIRouter(prefix="/investigations", tags=["Investigations"])


@router.post("/", status_code=status.HTTP_201_CREATED, response_model=dict)
async def create_investigation(
    request: InvestigationCreateRequest,
    db: Session = Depends(get_db_session)
):
    """Create a new investigation (placeholder)."""
    service = InvestigationService(db)
    result = service.create_investigation(request.model_dump())
    return result


@router.get("/{investigation_id}", response_model=dict)
async def get_investigation(
    investigation_id: str,
    db: Session = Depends(get_db_session)
):
    """Get investigation by ID (placeholder)."""
    service = InvestigationService(db)
    result = service.get_investigation(investigation_id)
    if not result:
        raise HTTPException(status_code=404, detail="Investigation not found")
    return result


@router.put("/{investigation_id}", response_model=dict)
async def update_investigation(
    investigation_id: str,
    request: InvestigationUpdateRequest,
    db: Session = Depends(get_db_session)
):
    """Update investigation (placeholder)."""
    service = InvestigationService(db)
    result = service.update_investigation(investigation_id, request.model_dump(exclude_unset=True))
    if not result:
        raise HTTPException(status_code=404, detail="Investigation not found")
    return result


@router.get("/", response_model=list)
async def list_investigations(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: Session = Depends(get_db_session)
):
    """List investigations (placeholder)."""
    service = InvestigationService(db)
    return service.list_investigations(skip, limit)


@router.get("/health")
async def health_check():
    """Health check endpoint for investigations router (public)."""
    logger.info("Investigations health check")
    return {"status": "healthy", "service": "investigations"}
