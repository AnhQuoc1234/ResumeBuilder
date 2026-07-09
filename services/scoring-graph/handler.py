"""scoring-graph (Feature 3, FR-3.1–3.7).

Lambda entrypoint for the three-agent LangGraph scoring pipeline. Selecting a
role returns a deterministic, inspectable score with a matched/missing keyword
breakdown (FR-3.5), persisted as SCORE#<resumeId>#<id> (FR-3.6).

If the LangGraph bundle exceeds Lambda's zip limit, this function switches to a
container image (CDK DockerImageFunction) — see Dockerfile. The handler contract
stays identical, so it is a packaging flip, not a redesign (BRD Risk #5).
"""

from __future__ import annotations

# from shared.auth import get_current_user
# from shared import dynamo
# from graph import build_scoring_graph


def handler(event: dict, context: object) -> dict:
    # user_id = get_current_user(event)
    # 1. read resume (dynamo) + selected role from the request (FR-3.1)
    # 2. run build_scoring_graph(): Role Analyzer -> Keyword Extractor -> Scorer
    # 3. dynamo.put_item(SCORE#<resumeId>#<id>) and return score + breakdown
    raise NotImplementedError("Phase 4")
