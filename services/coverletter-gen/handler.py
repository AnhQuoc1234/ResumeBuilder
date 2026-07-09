"""coverletter-gen (Feature 2, FR-2.1–2.3).

Drafts a tailored cover letter from a stored resume + a target role/JD using
Bedrock (Nova Lite default, NFR-2) behind a Bedrock Guardrail. Persists the
draft as COVERLETTER#<id>; editing and render reuse Phase 1 patterns.
"""

from __future__ import annotations

# from shared.auth import get_current_user
# from shared import dynamo
# from shared.guardrails import DEFAULT_MODEL_ID, guardrail_config


def handler(event: dict, context: object) -> dict:
    # user_id = get_current_user(event)
    # 1. read the selected resume (dynamo) + target role/JD from the request
    # 2. Bedrock InvokeModel(DEFAULT_MODEL_ID, **guardrail_config()) to draft
    # 3. dynamo.put_item(COVERLETTER#<id>) and return the draft
    raise NotImplementedError("Phase 3")
