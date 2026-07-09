"""Single-table DynamoDB access (Section 3 data model).

    PK  user_id
    SK  <document_type>#<document_id>   e.g. RESUME#a1b2c3, SCORE#g7h8i9#01
    GSI share-slug-index (PK share_slug) -> public read-only resume view (FR-1.9)

Structured fields are stored as native maps/lists, NOT JSON blobs, so a single
field updates without rewriting the item (FR-1.7). All callers key off
get_current_user(); nothing here reads identity directly.
"""

from __future__ import annotations

import os
from typing import Any, Iterable

# import boto3
# _table = boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])

TABLE_NAME_ENV = "TABLE_NAME"


def sk(document_type: str, document_id: str, *suffix: str) -> str:
    """Build a sort key, e.g. sk('RESUME', 'a1b2c3') -> 'RESUME#a1b2c3'."""
    return "#".join((document_type, document_id, *suffix))


def get_item(user_id: str, sort_key: str) -> dict[str, Any] | None:
    """Get one document. PK=user_id, SK=sort_key."""
    raise NotImplementedError("Phase 1: implement with table.get_item")


def query_by_prefix(user_id: str, sk_prefix: str) -> Iterable[dict[str, Any]]:
    """List documents whose SK begins_with sk_prefix.

    Powers: all versions of a resume (begins_with 'RESUME#', FR-1.10) and a
    resume's scores (begins_with 'SCORE#<resumeId>', FR-3.6).
    """
    raise NotImplementedError("Phase 1: implement with begins_with KeyCondition")


def put_item(item: dict[str, Any]) -> None:
    """Persist a document item (must include user_id + sk)."""
    raise NotImplementedError("Phase 1: implement with table.put_item")


def update_fields(user_id: str, sort_key: str, fields: dict[str, Any]) -> None:
    """Field-level update — only the named nested attributes (FR-1.7)."""
    raise NotImplementedError("Phase 1: implement with a scoped UpdateExpression")


def resolve_share_slug(share_slug: str) -> dict[str, Any] | None:
    """Resolve a public share link via share-slug-index (FR-1.9).

    Returns ONLY render-safe fields — never user_id or auth data (NFR-4).
    """
    raise NotImplementedError("Phase 1: query GSI share-slug-index")
