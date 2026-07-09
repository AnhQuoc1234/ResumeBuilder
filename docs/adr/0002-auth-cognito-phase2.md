# ADR 0002 — Authentication: Amazon Cognito, introduced in Phase 2

- **Status:** Accepted (roadmap v1.0, 2026-07-09)
- **Context:** The BRD left auth open. Building the full Resume Builder vertical
  slice first (top risk mitigation) means auth must not block Phase 1.
- **Decision:** Amazon Cognito user pools with an API Gateway JWT authorizer,
  added in Phase 2 rather than Phase 1. Phase 1 runs against a single hard-coded
  dev `user_id`.
- **Rationale:** Every data access is written against a `user_id` abstraction
  from day one via a single `get_current_user()` seam (`shared/auth.py`), so
  swapping the dev id for the verified Cognito `sub` claim is a contained change,
  not a rewrite. The public share path (FR-1.9) stays unauthenticated by design.
- **Consequences:** Do not scatter identity resolution through handlers. Phase 2
  re-verifies NFR-4 (public path exposes nothing tied to identity).
