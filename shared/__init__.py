"""Shared Python for the AI-Powered Career Toolkit Lambdas.

Imported by every function under services/. Keep this package free of
feature-specific logic — only cross-cutting concerns live here:

    auth        get_current_user() seam (dev id -> Cognito sub in Phase 2)
    dynamo      single-table access helpers (Section 3 data model)
    models      structured resume/document dataclasses
    guardrails  Bedrock Guardrail config applied to generative endpoints
    logging     no-PII logging convention (NFR-1)
"""
