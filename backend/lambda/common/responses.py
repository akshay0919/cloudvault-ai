from __future__ import annotations

import json
import os
from decimal import Decimal
from typing import Any


class _DecimalEncoder(json.JSONEncoder):
    def default(self, obj: Any) -> Any:
        if isinstance(obj, Decimal):
            return int(obj) if obj % 1 == 0 else float(obj)
        return super().default(obj)


def json_response(status_code: int, body: Any, headers: dict[str, str] | None = None) -> dict[str, Any]:
    origin = os.environ.get("CORS_ALLOWED_ORIGIN", "*")
    merged_headers = {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Headers": "Authorization,Content-Type",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    }
    if headers:
        merged_headers.update(headers)
    return {
        "statusCode": status_code,
        "headers": merged_headers,
        "body": "" if body is None else json.dumps(body, cls=_DecimalEncoder),
    }


def error_response(status_code: int, code: str, message: str) -> dict[str, Any]:
    return json_response(status_code, {"code": code, "message": message})
