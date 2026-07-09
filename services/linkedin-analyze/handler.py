"""linkedin-analyze (Feature 4, FR-4.1–4.3).

Takes manually pasted profile text (About/Experience/Skills) — NO scraping
(ToS constraint, Section 8). Runs a Bedrock completeness/quality analysis behind
a Guardrail and returns actionable suggestions: missing sections, weak phrasing.
Stores nothing beyond what the feature needs.
"""

from __future__ import annotations

# from shared.guardrails import DEFAULT_MODEL_ID, guardrail_config


def handler(event: dict, context: object) -> dict:
    # 1. read pasted profile text from the request body (FR-4.1)
    # 2. Bedrock InvokeModel(DEFAULT_MODEL_ID, **guardrail_config()) (FR-4.2)
    # 3. return structured suggestions (FR-4.3)
    raise NotImplementedError("Phase 5")
