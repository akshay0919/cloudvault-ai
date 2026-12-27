from __future__ import annotations

import json
import os
import urllib.request
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import PurePosixPath
from typing import Any

from common.auth import extract_user_id
from common.config import get_settings
from common.dynamodb import get_document, put_document, update_document_status
from common.responses import error_response, json_response
from common.s3 import create_presigned_upload_url, object_exists

EXTENSION_TO_TYPE = {
    ".pdf": "PDF",
    ".docx": "DOCX",
    ".xlsx": "XLSX",
    ".pptx": "PPTX",
    ".txt": "TXT",
    ".png": "PNG",
}


def _to_document_dto(item: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": item["documentId"],
        "name": item["name"],
        "type": item["type"],
        "sizeBytes": int(item["sizeBytes"]),
        "uploadedAt": item["uploadedAt"],
        "status": item["status"],
        "s3Key": item.get("s3Key"),
    }


def _request_upload_url(event: dict[str, Any], user_id: str) -> dict[str, Any]:
    body = json.loads(event.get("body") or "{}")
    file_name = str(body.get("fileName", "")).strip()
    content_type = str(body.get("contentType", "application/octet-stream")).strip()
    size_bytes = int(body.get("sizeBytes", 0))

    if not file_name or size_bytes <= 0:
        return error_response(400, "INVALID_UPLOAD_REQUEST", "fileName and positive sizeBytes are required.")

    suffix = PurePosixPath(file_name).suffix.lower()
    doc_type = EXTENSION_TO_TYPE.get(suffix)
    if not doc_type:
        return error_response(415, "UNSUPPORTED_FILE_TYPE", f"Unsupported file extension: {suffix or 'none'}")

    settings = get_settings()
    document_id = f"doc_{uuid.uuid4().hex[:12]}"
    safe_name = PurePosixPath(file_name).name
    s3_key = f"users/{user_id}/documents/{document_id}/{safe_name}"
    now = datetime.now(timezone.utc)
    expires_at = now + timedelta(seconds=settings.presigned_ttl_seconds)

    put_document(
        {
            "userId": user_id,
            "documentId": document_id,
            "name": safe_name,
            "type": doc_type,
            "contentType": content_type,
            "sizeBytes": size_bytes,
            "uploadedAt": now.isoformat(),
            "status": "Uploaded",
            "s3Key": s3_key,
        }
    )

    upload_url = create_presigned_upload_url(s3_key, content_type, settings.presigned_ttl_seconds)
    return json_response(
        200,
        {
            "documentId": document_id,
            "uploadUrl": upload_url,
            "s3Key": s3_key,
            "expiresAt": expires_at.isoformat(),
        },
    )


def _complete_upload(event: dict[str, Any], user_id: str) -> dict[str, Any]:
    document_id = (event.get("pathParameters") or {}).get("id")
    if not document_id:
        return error_response(400, "MISSING_DOCUMENT_ID", "Document id path parameter is required.")

    item = get_document(user_id, document_id)
    if not item:
        return error_response(404, "DOCUMENT_NOT_FOUND", "Document not found.")

    if not object_exists(item["s3Key"]):
        return error_response(409, "UPLOAD_INCOMPLETE", "Uploaded object was not found in S3.")

    updated = update_document_status(user_id, document_id, "Processing")
    _trigger_ai_summarization(updated)
    return json_response(200, _to_document_dto(updated))


def _trigger_ai_summarization(item: dict[str, Any]) -> None:
    """Forwards a non-blocking summarization trigger to the FastAPI AI service if configured."""
    ai_url = os.environ.get("AI_SERVICE_BASE_URL", "").rstrip("/")
    if not ai_url:
        return
    payload = json.dumps(
        {
            "documentId": item["documentId"],
            "userId": item["userId"],
            "s3Key": item["s3Key"],
            "fileName": item["name"],
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        f"{ai_url}/api/v1/documents/{item['documentId']}/summarize",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=2):
            pass
    except Exception:
        # Async metadata worker / retry queue handles transient AI trigger failures.
        return


def lambda_handler(event: dict[str, Any], _context: Any) -> dict[str, Any]:
    try:
        user_id = extract_user_id(event)
    except PermissionError as exc:
        return error_response(401, "UNAUTHORIZED", str(exc))

    path = event.get("rawPath") or event.get("path", "")
    if path.endswith("/upload-url"):
        return _request_upload_url(event, user_id)
    if path.endswith("/complete"):
        return _complete_upload(event, user_id)

    return error_response(404, "ROUTE_NOT_FOUND", "Unsupported upload route.")
