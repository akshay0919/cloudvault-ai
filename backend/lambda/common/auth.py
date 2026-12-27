from __future__ import annotations

from typing import Any


def extract_user_id(event: dict[str, Any]) -> str:
    """Extracts the Cognito `sub` claim from API Gateway HTTP API v2 or REST authorizer context."""
    authorizer = event.get("requestContext", {}).get("authorizer", {})
    jwt_claims = authorizer.get("jwt", {}).get("claims", {})
    rest_claims = authorizer.get("claims", {})
    user_id = jwt_claims.get("sub") or rest_claims.get("sub")
    if not user_id:
        raise PermissionError("Missing authenticated Cognito subject claim.")
    return str(user_id)
