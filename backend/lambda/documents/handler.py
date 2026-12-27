from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Any

from common.auth import extract_user_id
from common.dynamodb import delete_document_item, get_document, list_user_documents
from common.responses import error_response, json_response
from common.s3 import delete_object

DEFAULT_STORAGE_QUOTA_BYTES = 100 * 1024 * 1024 * 1024  # 100 GiB

TYPE_TO_CATEGORY = {
    "PDF": ("pdf", "PDFs"),
    "DOCX": ("office", "Office files"),
    "XLSX": ("office", "Office files"),
    "PPTX": ("office", "Office files"),
    "PNG": ("image", "Images"),
    "TXT": ("other", "Other"),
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


def _list_documents(event: dict[str, Any], user_id: str) -> dict[str, Any]:
    params = event.get("queryStringParameters") or {}
    status_filter = params.get("status")
    search = (params.get("search") or "").strip().lower()
    limit = min(int(params.get("limit", 50)), 100)

    items = list_user_documents(user_id, limit=100)
    filtered = [
        _to_document_dto(item)
        for item in items
        if (not status_filter or item.get("status") == status_filter)
        and (not search or search in item.get("name", "").lower())
    ]
    return json_response(200, {"items": filtered[:limit], "nextCursor": None, "total": len(filtered)})


def _get_stats(user_id: str) -> dict[str, Any]:
    items = list_user_documents(user_id, limit=500)
    now = datetime.now(timezone.utc)
    month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    seven_days_ago = now - timedelta(days=7)

    added_this_month = 0
    recent_uploads = 0
    ai_summaries = 0

    for item in items:
        if item.get("status") == "Summarized":
            ai_summaries += 1
        uploaded_raw = item.get("uploadedAt")
        if uploaded_raw:
            uploaded_at = datetime.fromisoformat(uploaded_raw)
            if uploaded_at >= month_start:
                added_this_month += 1
            if uploaded_at >= seven_days_ago:
                recent_uploads += 1

    return json_response(
        200,
        {
            "totalDocuments": len(items),
            "documentsAddedThisMonth": added_this_month,
            "aiSummaries": ai_summaries,
            "aiSummariesGrowthPercent": 0,
            "recentUploads": recent_uploads,
            "recentUploadsWindowDays": 7,
        },
    )


def _get_storage_usage(user_id: str) -> dict[str, Any]:
    items = list_user_documents(user_id, limit=500)
    totals: dict[str, dict[str, Any]] = {}
    used_bytes = 0

    for item in items:
        size_bytes = int(item.get("sizeBytes", 0))
        used_bytes += size_bytes
        category, label = TYPE_TO_CATEGORY.get(item.get("type", ""), ("other", "Other"))
        bucket = totals.setdefault(category, {"category": category, "label": label, "bytes": 0})
        bucket["bytes"] += size_bytes

    return json_response(
        200,
        {
            "usedBytes": used_bytes,
            "totalBytes": DEFAULT_STORAGE_QUOTA_BYTES,
            "segments": list(totals.values()),
        },
    )


def lambda_handler(event: dict[str, Any], _context: Any) -> dict[str, Any]:
    try:
        user_id = extract_user_id(event)
    except PermissionError as exc:
        return error_response(401, "UNAUTHORIZED", str(exc))

    method = event.get("requestContext", {}).get("http", {}).get("method") or event.get("httpMethod", "GET")
    path = event.get("rawPath") or event.get("path", "")
    document_id = (event.get("pathParameters") or {}).get("id")

    if path.endswith("/documents/stats") and method == "GET":
        return _get_stats(user_id)
    if path.endswith("/storage/usage") and method == "GET":
        return _get_storage_usage(user_id)
    if document_id and method == "GET":
        item = get_document(user_id, document_id)
        if not item:
            return error_response(404, "DOCUMENT_NOT_FOUND", "Document not found.")
        return json_response(200, _to_document_dto(item))
    if document_id and method == "DELETE":
        item = get_document(user_id, document_id)
        if not item:
            return error_response(404, "DOCUMENT_NOT_FOUND", "Document not found.")
        if item.get("s3Key"):
            delete_object(item["s3Key"])
        delete_document_item(user_id, document_id)
        return json_response(204, None)
    if method == "GET":
        return _list_documents(event, user_id)

    return error_response(405, "METHOD_NOT_ALLOWED", f"Unsupported method {method} for {path}.")
