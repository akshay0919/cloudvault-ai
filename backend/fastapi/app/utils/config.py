from __future__ import annotations

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "CloudVault AI Service"
    environment: str = "development"
    aws_region: str = "us-east-1"
    documents_bucket_name: str = ""
    documents_table_name: str = "cloudvault-documents"
    summaries_table_name: str = "cloudvault-summaries"
    bedrock_model_id: str = "anthropic.claude-3-5-sonnet-20241022-v2:0"
    cors_allowed_origins: list[str] = ["http://localhost:3000"]
    max_input_chars: int = 24000


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
