from __future__ import annotations

from functools import lru_cache

import boto3
from botocore.exceptions import ClientError

from common.config import get_settings


@lru_cache(maxsize=1)
def _get_s3_client():
    settings = get_settings()
    return boto3.client("s3", region_name=settings.aws_region)


def create_presigned_upload_url(s3_key: str, content_type: str, expires_in: int) -> str:
    settings = get_settings()
    return _get_s3_client().generate_presigned_url(
        ClientMethod="put_object",
        Params={
            "Bucket": settings.documents_bucket,
            "Key": s3_key,
            "ContentType": content_type,
        },
        ExpiresIn=expires_in,
    )


def object_exists(s3_key: str) -> bool:
    settings = get_settings()
    try:
        _get_s3_client().head_object(Bucket=settings.documents_bucket, Key=s3_key)
        return True
    except ClientError as exc:
        if exc.response.get("Error", {}).get("Code") in {"404", "NoSuchKey", "NotFound"}:
            return False
        raise


def delete_object(s3_key: str) -> None:
    settings = get_settings()
    _get_s3_client().delete_object(Bucket=settings.documents_bucket, Key=s3_key)
