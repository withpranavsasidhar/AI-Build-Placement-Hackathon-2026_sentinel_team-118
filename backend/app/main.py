"""
Sentinel Backend - Main Application
FastAPI application factory and configuration
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.config import settings
from app.core.logging import configure_logging, get_logger
from app.core.constants import API_V1_PREFIX, API_TITLE, API_DESCRIPTION, API_VERSION

# Import routers
from app.api.v1.auth import router as auth_router
from app.api.v1.products import router as products_router
from app.api.v1.reviews import router as reviews_router
from app.api.v1.investigations import router as investigations_router
from app.api.v1.analytics import router as analytics_router
from app.api.v1.trust import router as trust_router
from app.api.v1.users import router as users_router

# Import middleware
from app.middleware.logging import LoggingMiddleware
from app.middleware.timing import TimingMiddleware
from app.middleware.error_handling import (
    http_exception_handler,
    validation_exception_handler,
    general_exception_handler,
)

# Configure logging
configure_logging()
logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager.

    Args:
        app: FastAPI application instance

    Yields:
        None
    """
    # Startup
    logger.info("Starting Sentinel Backend", version=settings.app_version, environment=settings.app_env)

    # Initialize database connection
    try:
        from app.database.session import init_db
        init_db()
    except Exception as e:
        logger.warning(f"Database initialization skipped: {e}")

    yield

    # Shutdown
    logger.info("Shutting down Sentinel Backend")

    # Close database connection
    try:
        from app.database.session import close_db
        close_db()
    except Exception as e:
        logger.warning(f"Database closure skipped: {e}")


def create_app() -> FastAPI:
    """
    Create and configure FastAPI application.

    Returns:
        FastAPI: Configured FastAPI application
    """
    app = FastAPI(
        title=API_TITLE,
        description=API_DESCRIPTION,
        version=API_VERSION,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    # Configure CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Add custom middleware
    app.add_middleware(LoggingMiddleware)
    app.add_middleware(TimingMiddleware)

    # Add exception handlers
    app.add_exception_handler(StarletteHTTPException, http_exception_handler)
    app.add_exception_handler(RequestValidationError, validation_exception_handler)
    app.add_exception_handler(Exception, general_exception_handler)

    # Include routers
    app.include_router(auth_router, prefix=API_V1_PREFIX)
    app.include_router(products_router, prefix=API_V1_PREFIX)
    app.include_router(reviews_router, prefix=API_V1_PREFIX)
    app.include_router(investigations_router, prefix=API_V1_PREFIX)
    app.include_router(analytics_router, prefix=API_V1_PREFIX)
    app.include_router(trust_router, prefix=API_V1_PREFIX)
    app.include_router(users_router, prefix=API_V1_PREFIX)

    # Root endpoint
    @app.get("/")
    async def root():
        """Root endpoint."""
        return {
            "name": settings.app_name,
            "version": settings.app_version,
            "environment": settings.app_env,
            "status": "running",
        }

    # Health check endpoint
    @app.get("/health")
    async def health():
        """Health check endpoint."""
        return {
            "status": "healthy",
            "version": settings.app_version,
            "environment": settings.app_env,
        }

    return app


# Create application instance
app = create_app()
