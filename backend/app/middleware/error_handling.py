"""
Sentinel Backend - Error Handling Middleware
Global exception handling middleware
"""
from fastapi import Request, status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from app.core.logging import get_logger

logger = get_logger(__name__)


async def http_exception_handler(request: Request, exc):
    """
    Handle HTTP exceptions.

    Args:
        request: Incoming HTTP request
        exc: HTTP exception

    Returns:
        JSONResponse: Error response
    """
    logger.error(
        "HTTP exception",
        status_code=exc.status_code,
        detail=exc.detail,
        path=request.url.path,
    )
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail, "path": request.url.path},
    )


async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """
    Handle validation exceptions.

    Args:
        request: Incoming HTTP request
        exc: Validation exception

    Returns:
        JSONResponse: Validation error response
    """
    logger.warning(
        "Validation error",
        errors=exc.errors(),
        path=request.url.path,
    )
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": "Validation error", "errors": exc.errors()},
    )


async def general_exception_handler(request: Request, exc: Exception):
    """
    Handle general exceptions.

    Args:
        request: Incoming HTTP request
        exc: General exception

    Returns:
        JSONResponse: Error response
    """
    logger.error(
        "Unhandled exception",
        error=str(exc),
        type=type(exc).__name__,
        path=request.url.path,
    )
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Internal server error"},
    )
