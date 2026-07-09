"""No-PII logging convention (NFR-1).

Resume/PII content NEVER goes to CloudWatch — only operational and error logs.
Use this helper instead of logging raw event bodies or parsed resume fields.
The Phase 7 privacy audit greps for violations of this rule.
"""

from __future__ import annotations

import logging

logger = logging.getLogger("ai-career-toolkit")
logger.setLevel(logging.INFO)

# Attributes that must never be logged, even if a dict is passed through.
PII_KEYS = frozenset(
    {"contact", "email", "phone", "summary", "skills", "experience", "education"}
)


def safe_meta(event: dict) -> dict:
    """Extract only non-PII operational metadata from a Lambda event."""
    ctx = event.get("requestContext", {})
    return {
        "path": event.get("path"),
        "method": event.get("httpMethod"),
        "request_id": ctx.get("requestId"),
    }
