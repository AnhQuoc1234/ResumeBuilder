"""resume-parse (Feature 1, FR-1.3–1.6).

Triggered by S3 ObjectCreated on the user-uploads prefix. Extracts structured
content with Textract (FR-1.4), classifies sections heuristic-first with a
Bedrock Nova Lite fallback only for low-confidence blocks (FR-1.5, NFR-2/6),
then persists nested fields to DynamoDB under RESUME#<id> (FR-1.6).
"""

from __future__ import annotations

# from shared import dynamo, models
# from shared.logging import logger, safe_meta


def handler(event: dict, context: object) -> None:
    # for record in event["Records"]:
    #   1. read the S3 object key (user_id is in the prefix)
    #   2. Textract: extract contact/summary/skills/experience/education
    #   3. classify sections: heuristics first, Nova Lite fallback if ambiguous
    #   4. dynamo.put_item(resume keyed by user_id + RESUME#<id>)
    raise NotImplementedError("Phase 1, step 2-5")
