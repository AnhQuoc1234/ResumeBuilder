"""interview-session (Feature 5, FR-5.1–5.4).

Runs a text-based simulated interview via Bedrock, maintaining turn state in
DynamoDB under INTERVIEW#<id> (FR-5.2), and gives per-answer feedback (FR-5.3).

Ship the text MVP first. The voice loop (Amazon Transcribe speech->text,
Amazon Polly text->speech, FR-5.4) stays behind a feature flag.
"""

from __future__ import annotations

# from shared.auth import get_current_user
# from shared import dynamo
# from shared.guardrails import DEFAULT_MODEL_ID, guardrail_config

VOICE_ENABLED = False  # feature flag (FR-5.4); text MVP first


def handler(event: dict, context: object) -> dict:
    # user_id = get_current_user(event)
    # 1. select role/track (FR-5.1) or resume an INTERVIEW#<id> session
    # 2. Bedrock turn: ask question / evaluate answer with feedback (FR-5.3)
    # 3. persist updated turn state under INTERVIEW#<id> (FR-5.2)
    #    if VOICE_ENABLED: wrap input via Transcribe and output via Polly (FR-5.4)
    raise NotImplementedError("Phase 6")
