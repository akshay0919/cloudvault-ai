from __future__ import annotations

import logging
from typing import Any

logger = logging.getLogger(__name__)
logger.setLevel(logging.INFO)


def lambda_handler(event: dict[str, Any], _context: Any) -> dict[str, Any]:
    """Amazon Cognito trigger hook (Pre-Token Generation / Post-Confirmation)."""
    trigger_source = event.get("triggerSource", "unknown")
    user_name = event.get("userName", "unknown")
    logger.info("Cognito auth trigger executed", extra={"trigger_source": trigger_source, "user_name": user_name})
    return event
