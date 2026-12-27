from __future__ import annotations

from typing import Any

from common.dynamodb import update_document_status
from common.responses import error_response, json_response


def lambda_handler(event: dict[str, Any], _context: Any) -> dict[str, Any]:
    """Updates DynamoDB document processing status from S3/EventBridge or AI worker callbacks."""
    detail = event.get("detail") or event
    user_id = detail.get("userId")
    document_id = detail.get("documentId")
    status = detail.get("status")

    if not user_id or not document_id or status not in {"Uploaded", "Processing", "Summarized", "Failed"}:
        return error_response(400, "INVALID_METADATA_EVENT", "userId, documentId, and valid status are required.")

    updated = update_document_status(user_id, document_id, status)
    return json_response(200, {"documentId": updated["documentId"], "status": updated["status"]})
