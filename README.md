# AI-Powered Career Toolkit

A serverless AWS monorepo for a resume/career toolkit — five features on one
shared foundation. Scaffolded from
[`docs/AI_Career_Toolkit_Implementation_Roadmap.md`](docs/AI_Career_Toolkit_Implementation_Roadmap.md).

Region: `ap-southeast-1` (Singapore). IaC: AWS CDK (TypeScript). Runtime for AI
Lambdas: Python 3.12. Frontend: React SPA (Vite + TS).

## Repository layout

```
.
├── infra/                  # CDK app (TypeScript)
│   ├── bin/app.ts          # instantiates shared + auth + 5 feature stacks
│   └── lib/
│       ├── shared-stack.ts        # S3, DynamoDB, API GW, CloudFront, logs (Phase 0)
│       ├── feature-props.ts       # common props + least-privilege helper (NFR-3)
│       ├── auth-stack.ts          # Cognito (Phase 2)
│       ├── resume-stack.ts        # Feature 1 (Phase 1)
│       ├── coverletter-stack.ts   # Feature 2 (Phase 3)
│       ├── scoring-stack.ts       # Feature 3, LangGraph (Phase 4)
│       ├── linkedin-stack.ts      # Feature 4 (Phase 5)
│       └── interview-stack.ts     # Feature 5 (Phase 6)
├── services/               # Lambda source, one dir per function (Python 3.12)
│   ├── resume-parse/       # S3 event -> Textract -> classify -> DynamoDB
│   ├── resume-crud/        # field-level edit + versions + share slug
│   ├── resume-render/      # on-demand PDF
│   ├── coverletter-gen/    # Bedrock draft
│   ├── scoring-graph/      # LangGraph agents (+ container-image fallback)
│   ├── linkedin-analyze/   # Bedrock analysis
│   └── interview-session/  # conversational Bedrock (+ voice flag)
├── shared/                 # shared Python: auth seam, dynamo, models, guardrails, logging
├── web/                    # React SPA (Vite + TS)
│   └── src/{api,routes,components}/
└── docs/                   # roadmap, ADRs, AIF-C01 mapping, architecture
```

## Phase order

`0 Foundation → 1 Resume Builder (critical slice) → 2 Auth → 3 Cover Letter →
4 Scoring → 5 LinkedIn → 6 Interview → 7 Responsible-AI hardening`. See the
roadmap for definitions of done per phase.

## Getting started

```bash
# Frontend
cd web && npm install && npm run dev

# Infra (after configuring AWS credentials)
cd infra && npm install && npx cdk synth
```

> Status: **frontend built, backend scaffolded.** The `web/` SPA is a complete,
> runnable UI for all five features (Sunrise theme, mock data) — `cd web && npm run dev`.
> The `infra/` stacks and `services/` handlers are still stubs with `TODO(Phase N)`
> markers and FR/NFR references. Next step: Phase 0 — implement `shared-stack`,
> then wire the SPA's `src/api/client.ts` to the real API in place of `src/mocks/`.
