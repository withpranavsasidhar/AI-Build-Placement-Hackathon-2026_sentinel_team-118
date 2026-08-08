"""
Sentinel Backend - Product Repository
"""
from typing import Optional, List, Dict
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.models.product import Product
from app.models.ai_analysis import AIAnalysis
from app.repositories.base import BaseRepository
from app.core.logging import get_logger
import uuid

logger = get_logger(__name__)

# In-memory product store for testing
_products_store = {}
_analyses_store = {}

def get_product_store():
    """Get the product store."""
    return _products_store

def get_analyses_store():
    """Get the analyses store."""
    return _analyses_store

class ProductRepository(BaseRepository[Product]):
    """
    Repository for Product model operations.
    """

    def __init__(self, db: Session):
        """
        Initialize product repository.

        Args:
            db: Database session
        """
        super().__init__(Product, db)

    def create_product(self, product_data: Dict) -> Product:
        """
        Create a new product (in-memory for testing).

        Args:
            product_data: Product data dictionary

        Returns:
            Product: Created product instance
        """
        if "id" not in product_data:
            product_data["id"] = str(uuid.uuid4())
        
        _products_store[product_data["id"]] = product_data
        
        # Return a mock Product object
        return Product(**product_data)

    def update_product(self, product_id: str, update_data: Dict) -> Optional[Product]:
        """
        Update a product (in-memory for testing).

        Args:
            product_id: Product ID
            update_data: Update data dictionary

        Returns:
            Optional[Product]: Updated product instance or None
        """
        if product_id in _products_store:
            _products_store[product_id].update(update_data)
            return Product(**_products_store[product_id])
        return None

    def find_by_id(self, product_id: str) -> Optional[Product]:
        """
        Find product by ID (in-memory for testing).

        Args:
            product_id: Product ID

        Returns:
            Optional[Product]: Product instance or None
        """
        if product_id in _products_store:
            return Product(**_products_store[product_id])
        return None

    def list_products(
        self,
        skip: int = 0,
        limit: int = 100,
        filters: Optional[Dict] = None
    ) -> List[Product]:
        """
        List products with pagination and filtering (in-memory for testing).

        Args:
            skip: Number of records to skip
            limit: Maximum number of records to return
            filters: Optional filter dictionary

        Returns:
            List[Product]: List of product instances
        """
        products = list(_products_store.values())
        
        if filters:
            if "marketplace" in filters:
                products = [p for p in products if p.get("marketplace") == filters["marketplace"]]
            if "brand" in filters:
                products = [p for p in products if p.get("brand") == filters["brand"]]
            if "category" in filters:
                products = [p for p in products if p.get("category") == filters["category"]]
            if "status" in filters:
                products = [p for p in products if p.get("status") == filters["status"]]
        
        return [Product(**p) for p in products[skip:skip+limit]]

    def delete_product(self, product_id: str) -> bool:
        """
        Delete a product (in-memory for testing).

        Args:
            product_id: Product ID

        Returns:
            bool: True if deleted, False otherwise
        """
        if product_id in _products_store:
            del _products_store[product_id]
            return True
        return False

    def save_analysis(self, analysis_data: Dict) -> AIAnalysis:
        """
        Save analysis result (in-memory for testing).

        Args:
            analysis_data: Analysis data dictionary

        Returns:
            AIAnalysis: Created analysis instance
        """
        if "id" not in analysis_data:
            analysis_data["id"] = str(uuid.uuid4())
        
        _analyses_store[analysis_data["id"]] = analysis_data
        
        return AIAnalysis(**analysis_data)

    def get_latest_analysis(self, product_id: str) -> Optional[AIAnalysis]:
        """
        Get latest analysis for a product (in-memory for testing).

        Args:
            product_id: Product ID

        Returns:
            Optional[AIAnalysis]: Latest analysis instance or None
        """
        for analysis_id, analysis_data in _analyses_store.items():
            if analysis_data.get("input_data", {}).get("product_id") == product_id:
                return AIAnalysis(**analysis_data)
        return None

    def get_by_brand(self, brand: str, skip: int = 0, limit: int = 100) -> List[Product]:
        """
        Get products by brand.

        Args:
            brand: Product brand
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Product]: List of product instances
        """
        return self.db.query(Product).filter(
            Product.brand == brand
        ).offset(skip).limit(limit).all()

    def get_by_marketplace(self, marketplace: str, skip: int = 0, limit: int = 100) -> List[Product]:
        """
        Get products by marketplace.

        Args:
            marketplace: Product marketplace
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Product]: List of product instances
        """
        return self.db.query(Product).filter(
            Product.marketplace == marketplace
        ).offset(skip).limit(limit).all()

    def search_by_name(self, name: str, skip: int = 0, limit: int = 100) -> List[Product]:
        """
        Search products by name.

        Args:
            name: Product name or partial name
            skip: Number of records to skip
            limit: Maximum number of records to return

        Returns:
            List[Product]: List of product instances
        """
        return self.db.query(Product).filter(
            Product.name.contains(name)
        ).offset(skip).limit(limit).all()
