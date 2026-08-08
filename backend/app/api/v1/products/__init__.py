"""
Sentinel Backend - Products Router
Product management and analysis endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.core.dependencies import get_db_session
from app.schemas.product_analysis import (
    ProductUploadRequest,
    ProductAnalysisRequest,
    ProductFilterRequest,
    ProductAnalysisResponse,
    ProductHistoryResponse,
    ProductDetailsResponse,
    AnalysisStatusResponse,
)
from app.services.product_analysis import ProductAnalysisService
from app.core.logging import get_logger

logger = get_logger(__name__)
router = APIRouter(prefix="/products", tags=["Products"])


@router.get("/health")
async def health_check():
    """Health check endpoint for products router (public)."""
    logger.info("Products health check")
    return {"status": "healthy", "service": "products"}


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_product(
    request: ProductUploadRequest,
    db: Session = Depends(get_db_session)
):
    """
    Upload product image and create product record (mock implementation).
    """
    service = ProductAnalysisService(db)
    
    try:
        # Create product (mock file upload)
        product = service.upload_product(
            file_name=request.file_name,
            file_size=request.file_size,
            content_type=request.content_type,
            marketplace=request.marketplace,
            product_url=request.product_url,
            product_name=request.product_name,
            brand=request.brand,
            category=request.category,
            user_id="mock_user_id"
        )
        
        return {
            "id": product["id"],
            "name": product["name"],
            "brand": product["brand"],
            "marketplace": product["marketplace"],
            "image_url": product["image_url"],
            "status": product["status"],
            "message": "Product uploaded successfully"
        }
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.post("/analyze")
async def analyze_product(
    request: ProductAnalysisRequest,
    db: Session = Depends(get_db_session)
):
    """
    Start product analysis.
    """
    service = ProductAnalysisService(db)
    
    try:
        result = service.start_analysis(
            product_id=request.product_id,
            analysis_type=request.analysis_type,
            options=request.options
        )
        return result
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.get("/status/{analysis_id}", response_model=AnalysisStatusResponse)
async def get_analysis_status(
    analysis_id: str,
    db: Session = Depends(get_db_session)
):
    """
    Get analysis status.
    """
    service = ProductAnalysisService(db)
    
    try:
        status = service.get_analysis_status(analysis_id)
        return status
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e)
        )


@router.get("/result/{analysis_id}", response_model=ProductAnalysisResponse)
async def get_analysis_result(
    analysis_id: str,
    db: Session = Depends(get_db_session)
):
    """
    Get analysis result.
    """
    service = ProductAnalysisService(db)
    
    try:
        result = service.get_analysis_result(analysis_id)
        return result
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.get("/history/{product_id}", response_model=ProductHistoryResponse)
async def get_product_history(
    product_id: str,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: Session = Depends(get_db_session)
):
    """
    Get product analysis history.
    """
    service = ProductAnalysisService(db)
    
    try:
        history = service.list_history(product_id, skip=skip, limit=limit)
        return history
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e)
        )


@router.get("/{product_id}", response_model=ProductDetailsResponse)
async def get_product_details(
    product_id: str,
    db: Session = Depends(get_db_session)
):
    """
    Get product details.
    """
    service = ProductAnalysisService(db)
    
    try:
        product = service.repository.find_by_id(product_id)
        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found"
            )
        
        # Get latest analysis
        latest_analysis = service.repository.get_latest_analysis(product_id)
        
        return {
            "id": product.id,
            "name": product.name,
            "brand": product.brand,
            "category": product.category,
            "marketplace": product.marketplace,
            "image_url": product.image_url,
            "description": product.description,
            "status": product.status,
            "latest_analysis": latest_analysis,
            "created_at": product.created_at,
            "updated_at": product.updated_at,
        }
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e)
        )


@router.delete("/{product_id}")
async def delete_product(
    product_id: str,
    db: Session = Depends(get_db_session)
):
    """
    Delete a product.
    """
    service = ProductAnalysisService(db)
    
    try:
        success = service.delete_product(product_id)
        if success:
            return {"message": "Product deleted successfully"}
        else:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found"
            )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.get("/", response_model=list)
async def list_products(
    marketplace: str = Query(None),
    brand: str = Query(None),
    category: str = Query(None),
    status: str = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    db: Session = Depends(get_db_session)
):
    """
    List products with filtering.
    """
    service = ProductAnalysisService(db)
    
    filters = {}
    if marketplace:
        filters["marketplace"] = marketplace
    if brand:
        filters["brand"] = brand
    if category:
        filters["category"] = category
    if status:
        filters["status"] = status
    
    products = service.repository.list_products(skip=skip, limit=limit, filters=filters)
    
    return [
        {
            "id": p.id,
            "name": p.name,
            "brand": p.brand,
            "category": p.category,
            "marketplace": p.marketplace,
            "image_url": p.image_url,
            "status": p.status,
            "created_at": p.created_at,
        }
        for p in products
    ]