"""resume-render (Feature 1, FR-1.8).

Generates a clean PDF from structured resume data at request time — no
pre-caching (Section 3.2). Writes the PDF to S3 and returns a short-lived
presigned URL. Reused by the Cover Letter feature's render step (Phase 3).
"""

from __future__ import annotations

# from shared.auth import get_current_user
# from shared import dynamo


def handler(event: dict, context: object) -> dict:
    # user_id = get_current_user(event)
    # 1. dynamo.get_item(user_id, RESUME#<id>)  (or COVERLETTER#<id> when reused)
    # 2. render structured data -> PDF (template engine)
    # 3. put PDF to S3 under the user's prefix; return a presigned GET URL
    raise NotImplementedError("Phase 1, step 7")
