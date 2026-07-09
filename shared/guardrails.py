"""Bedrock Guardrail configuration for generative endpoints.

Applied consistently to every LLM-generating path (cover letter, LinkedIn
analysis, interview) — Responsible-AI mapping, hardened in Phase 7. The scoring
Scorer agent uses NO LLM (deterministic, NFR-6) and needs no guardrail.

Default model is Nova Lite (NFR-2); any Nova Pro use must be justified in a
code comment at the call site.
"""

from __future__ import annotations

import os

NOVA_LITE = "amazon.nova-lite-v1:0"
NOVA_PRO = "amazon.nova-pro-v1:0"

DEFAULT_MODEL_ID = NOVA_LITE


def guardrail_config() -> dict[str, str]:
    """Return the guardrail id/version to attach to a Bedrock InvokeModel call.

    Populated from stack outputs (Phase 7). Empty in earlier phases.
    """
    return {
        "guardrailIdentifier": os.environ.get("GUARDRAIL_ID", ""),
        "guardrailVersion": os.environ.get("GUARDRAIL_VERSION", "DRAFT"),
    }
