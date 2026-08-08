"""
Sentinel Backend - Enterprise Trust Intelligence Platform
Configuration Module
"""
from pydantic_settings import BaseSettings
from pydantic import Field
from typing import List
import os


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # Application
    app_name: str = Field(default="Sentinel", description="Application name")
    app_version: str = Field(default="1.0.0", description="Application version")
    app_env: str = Field(default="development", description="Environment (development/staging/production)")
    debug: bool = Field(default=True, description="Debug mode")

    # Server
    host: str = Field(default="0.0.0.0", description="Server host")
    port: int = Field(default=8000, description="Server port")
    workers: int = Field(default=4, description="Number of worker processes")

    # Database
    database_url: str = Field(
        default="postgresql://user:password@localhost:5432/sentinel",
        description="PostgreSQL connection URL"
    )
    database_pool_size: int = Field(default=20, description="Database connection pool size")
    database_max_overflow: int = Field(default=10, description="Database max overflow connections")

    # Redis
    redis_url: str = Field(default="redis://localhost:6379/0", description="Redis connection URL")
    redis_pool_size: int = Field(default=10, description="Redis connection pool size")

    # Security
    secret_key: str = Field(default="your-secret-key-here", description="JWT secret key")
    algorithm: str = Field(default="HS256", description="JWT algorithm")
    access_token_expire_minutes: int = Field(default=30, description="Access token expiration in minutes")
    refresh_token_expire_days: int = Field(default=7, description="Refresh token expiration in days")

    # CORS
    cors_origins: List[str] = Field(
        default=["http://localhost:3000", "http://127.0.0.1:3000"],
        description="CORS allowed origins"
    )

    # Logging
    log_level: str = Field(default="INFO", description="Logging level")
    log_format: str = Field(default="json", description="Log format (json/text)")

    # AI Services
    ai_model_path: str = Field(default="./models", description="AI model directory path")
    ai_batch_size: int = Field(default=32, description="AI batch processing size")
    ai_timeout: int = Field(default=300, description="AI request timeout in seconds")

    # File Storage
    upload_dir: str = Field(default="./uploads", description="File upload directory")
    max_file_size: int = Field(default=10485760, description="Maximum file size in bytes (10MB)")
    allowed_extensions: List[str] = Field(
        default=["jpg", "jpeg", "png", "pdf"],
        description="Allowed file extensions"
    )

    # Email
    smtp_host: str = Field(default="smtp.gmail.com", description="SMTP host")
    smtp_port: int = Field(default=587, description="SMTP port")
    smtp_user: str = Field(default="your-email@gmail.com", description="SMTP username")
    smtp_password: str = Field(default="your-password", description="SMTP password")
    smtp_from: str = Field(default="noreply@sentinel.ai", description="From email address")

    # Celery
    celery_broker_url: str = Field(default="redis://localhost:6379/1", description="Celery broker URL")
    celery_result_backend: str = Field(default="redis://localhost:6379/2", description="Celery result backend")

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False


# Global settings instance
settings = Settings()
