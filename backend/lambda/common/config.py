from __future__ import annotations

import os
from dataclasses import dataclass


@dataclass(frozen=True)
class LambdaSettings:
    aws_region: str
    documents_bucket: str
    documents_table: str
    ai_service_url: str
    allowed_origin: str
    presigned_ttl_seconds: int = 300


def get_settings() -> LambdaSettings:
    return LambdaSettings(
        aws_region=os.environ.get("AWS_REGION", "us-east-1"),
        documents_bucket=os.environ["DOCUMENTS_BUCKET_NAME"],
        documents_table=os.environ["DOCUMENTS_TABLE_NAME"],
        ai_service_url=os.environ.get("AI_SERVICE_BASE_URL", ""),
        allowed_origin=os.environ.get("CORS_ALLOWED_ORIGIN", "*"),
        presigned_ttl_seconds=int(os.environ.get("PRESIGNED_URL_TTL_SECONDS", "300")),
    )
