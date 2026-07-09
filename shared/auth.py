"""The single user-identity seam.

Roadmap Phase 1 note: implement ALL data access through this one function.
In Phase 1 it returns a fixed dev id so the full vertical slice can be built
without auth. In Phase 2 the body is replaced with the verified Cognito `sub`
claim from the API Gateway authorizer context — a contained change, not a
rewrite. Do NOT scatter user_id resolution through handlers.
"""

from __future__ import annotations

# Phase 1 only. Removed once Cognito lands (Phase 2).
_DEV_USER_ID = "dev-user-0001"


def get_current_user(event: dict) -> str:
    """Return the current user_id for a Lambda invocation.

    Phase 2 implementation:
        return event["requestContext"]["authorizer"]["claims"]["sub"]
    """
    _ = event  # unused until Phase 2
    return _DEV_USER_ID
