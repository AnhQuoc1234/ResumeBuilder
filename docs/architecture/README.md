# Architecture

Portfolio-facing architecture overview (roadmap Phase 7 deliverable). Fill in as
the build progresses; keep diagrams in this folder.

## System shape

React SPA (S3 + CloudFront) → API Gateway → per-feature Lambdas → Bedrock /
Textract / DynamoDB / S3. One shared foundation (`AiCareerToolkit-Shared`),
five feature stacks (`AiCareerToolkit-Resume`, `-CoverLetter`, `-Scoring`,
`-LinkedIn`, `-Interview`), one auth stack. Region: `ap-southeast-1`.

## Data model

Single-table DynamoDB — see the roadmap Section 3 and `shared/dynamo.py`:
`PK=user_id`, `SK=<type>#<id>`, GSI `share-slug-index`.

## Diagrams

_TODO: add a C4 context + container diagram and the request flow for the Phase 1
upload → parse → persist → render chain._
