"""resume-crud (Feature 1, FR-1.7, FR-1.9, FR-1.10).

Serves the resume editor API:
  GET    /resumes                list a user's resume versions (begins_with RESUME#)
  POST   /resumes                create / duplicate a version (FR-1.10)
  GET    /resumes/{id}           read one resume
  PATCH  /resumes/{id}           field-level edit, single fields (FR-1.7)
  POST   /resumes/{id}/share     generate an unguessable share slug (FR-1.9)

Public share resolution lives in its own unauthenticated route, not here.
"""

from __future__ import annotations

# from shared.auth import get_current_user
# from shared import dynamo


def handler(event: dict, context: object) -> dict:
    # user_id = get_current_user(event)  # dev id in Phase 1, Cognito sub in Phase 2
    # route on event["httpMethod"] + resource; call the matching dynamo helper
    raise NotImplementedError("Phase 1, step 6 & 9")
