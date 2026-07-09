# AI-Powered Career Toolkit — Implementation Roadmap

**Companion to:** BRD v1.0 (July 8, 2026)
**Prepared for:** Vuong Quoc Anh — AI Engineer (Project Owner & Developer)
**Roadmap version:** 1.0 · **Date:** July 9, 2026

---

## 0. How to read this roadmap

This document turns the BRD's *what* into a *how* and a *when*. It is organized as a sequence of phases. Each phase is a shippable increment — you can stop after any phase and still have something demoable. The sequencing follows the BRD's own top risk mitigation: **build the Resume Builder end-to-end first, prove the shared-infrastructure patterns, then reuse them for the remaining four features.**

Two decisions that the BRD left open have been made here so you can start immediately:

- **Infrastructure as Code: AWS CDK (TypeScript).** Type-safe, high-level serverless constructs, one language across infra and frontend, and a strong portfolio signal for an AI/ML engineering role. Rationale detailed in Section 2.
- **Authentication: Amazon Cognito**, introduced in Phase 2 rather than Phase 1. Phase 1 runs against a single hard-coded `user_id` so you can build the full vertical slice fast; because every data access is written against a `user_id` abstraction from day one, swapping in Cognito is a contained change, not a rewrite.

Everything traces back to a BRD requirement ID (FR-x, NFR-x) or open item so nothing in the BRD is dropped.

---

## 1. Guiding principles

These hold across every phase and should be treated as non-negotiable acceptance criteria:

1. **Vertical slices, not horizontal layers.** Build one feature fully (UI → API → Lambda → AI service → storage → back to UI) before starting the next. This is the BRD's High-impact risk mitigation for scope creep.
2. **Shared infrastructure, reused (NFR-7).** One S3 bucket, one DynamoDB table, one API Gateway, one CloudFront distribution, one CloudWatch setup — parameterized per feature, never duplicated.
3. **Deterministic over LLM where equivalent (NFR-2, NFR-6).** Scoring and section classification try heuristics first; the LLM is a fallback, not the default. This keeps cost down and keeps behavior inspectable.
4. **Privacy by construction (NFR-1, NFR-4).** No resume/PII content in logs. S3 blocks all public access. Public sharing is a separate read-only path keyed by unguessable slugs.
5. **Least privilege from the first commit (NFR-3).** No wildcard resource ARNs in any committed policy. Each Lambda gets its own scoped role.
6. **Everything is code and reproducible.** No click-ops in the console for anything that ships. If it exists in AWS, it exists in the CDK app.

---

## 2. Technology decisions and rationale

**Frontend:** React SPA (Vite build) → S3 + CloudFront, exactly as the BRD specifies. Use TypeScript for parity with the CDK app. React Router for the feature routes; a lightweight data layer (TanStack Query) for API calls and caching.

**IaC — AWS CDK (TypeScript), chosen over SAM and Terraform.** SAM is excellent but YAML-heavy and awkward once you have multi-agent orchestration, per-Lambda roles, and a CloudFront + S3 SPA to wire together. Terraform is industry-standard but verbose for pure serverless and adds a second language/toolchain. CDK gives you: L2/L3 constructs that collapse a whole feature's plumbing into a few lines, compile-time checking of your infra, easy least-privilege grants (`table.grantReadWriteData(fn)` generates a scoped policy — directly serving NFR-3), and a single TypeScript toolchain shared with the frontend. For a solo developer building a portfolio artifact, that consolidation is the deciding factor.

**Backend runtime:** Python 3.12 Lambdas for anything touching Bedrock/Textract/LangGraph (best SDK and LangGraph support), packaged with the AWS Lambda Python bundling in CDK. Node/TypeScript is acceptable for thin CRUD Lambdas if you prefer one language, but Python is recommended where the AI logic lives.

**AI services (per BRD):** Amazon Bedrock (Nova Lite as default model, Nova Pro only where quality demands it — NFR-2), Amazon Textract for parsing, LangGraph inside Lambda for multi-agent orchestration, plus Transcribe/Polly for the Feature 5 voice stretch goal.

**Auth:** Amazon Cognito user pools with a JWT authorizer on API Gateway (Phase 2).

**Region:** `ap-southeast-1` (Singapore), per BRD Section 8 / NFR-5.

**Repository layout (monorepo):**

```
ai-career-toolkit/
├── infra/                  # CDK app (TypeScript)
│   ├── bin/app.ts
│   └── lib/
│       ├── shared-stack.ts        # S3, DynamoDB, CloudFront, CloudWatch, API GW root
│       ├── resume-stack.ts        # Feature 1 Lambdas + routes
│       ├── coverletter-stack.ts   # Feature 2
│       ├── scoring-stack.ts       # Feature 3 (LangGraph)
│       ├── linkedin-stack.ts      # Feature 4
│       ├── interview-stack.ts     # Feature 5
│       └── auth-stack.ts          # Cognito (Phase 2)
├── services/               # Lambda source, one dir per function
│   ├── resume-parse/
│   ├── resume-crud/
│   ├── resume-render/
│   ├── coverletter-gen/
│   ├── scoring-graph/      # LangGraph agents
│   ├── linkedin-analyze/
│   └── interview-session/
├── shared/                 # shared Python: dynamo access, models, guardrail config
├── web/                    # React SPA (Vite + TS)
└── docs/                   # architecture diagrams, ADRs, this roadmap
```

---

## 3. Data model (locked in Phase 0)

Single-table DynamoDB design, exactly as the BRD specifies, defined once and reused by every feature:

- **Partition key:** `user_id`
- **Sort key:** `document_type#document_id` — e.g. `RESUME#a1b2c3`, `COVERLETTER#d4e5f6`, `SCORE#g7h8i9`, `INTERVIEW#j0k1l2`
- **Attributes:** structured nested fields (`contact`, `summary`, `skills[]`, `experience[]`, `education[]`) stored as native DynamoDB maps/lists, **not** JSON blobs, so individual fields update without a full rewrite (FR-1.7).
- **Global Secondary Index `share-slug-index`:** partition key `share_slug`. Powers the public read-only resume view (FR-1.9) without exposing `user_id` or requiring a table scan.

Write the access patterns down before writing code:

| Access pattern | Key condition |
|---|---|
| Get all docs for a user | PK = `user_id` |
| Get one resume | PK = `user_id`, SK = `RESUME#<id>` |
| List a user's resume versions (FR-1.10) | PK = `user_id`, SK begins_with `RESUME#` |
| Resolve a public share link (FR-1.9) | GSI `share-slug-index`, `share_slug` = slug |
| Get a resume's scores (FR-3.6) | PK = `user_id`, SK begins_with `SCORE#<resumeId>` |

---

## 4. Phased build plan

### Phase 0 — Foundation (shared infra + repo)
*Goal: an empty but deployable skeleton with all shared infrastructure standing.*

Set up the monorepo, tooling, and the `shared-stack` so every later phase just plugs into it.

- Initialize monorepo, CDK app, and CI (GitHub Actions: lint, build, `cdk synth` on PR).
- `shared-stack`: S3 bucket with **Block Public Access on** (NFR-4), DynamoDB single table + `share-slug-index` GSI (Section 3), API Gateway REST API root, CloudFront distribution + S3 origin for the SPA, CloudWatch log groups with a **no-PII logging convention** documented (NFR-1).
- Establish the least-privilege IAM baseline: a helper pattern in CDK where each Lambda gets its own role and scoped grants; lint/CI check that rejects `Resource: "*"` in synthesized policies (NFR-3).
- Deploy a "hello world" React SPA through CloudFront to prove the frontend pipeline end-to-end.

**Definition of done:** `cdk deploy` stands up all shared resources in `ap-southeast-1`; the placeholder SPA loads over HTTPS via CloudFront; CI is green.

---

### Phase 1 — Resume Builder, end-to-end (Feature 1) ← the critical vertical slice
*Goal: prove every architectural pattern the other four features will reuse. This is the highest-priority phase in the whole project.*

This maps FR-1.1 through FR-1.10. Build it as a chain, testing each link before adding the next.

1. **Upload → S3** (FR-1.1, FR-1.2): presigned-URL upload from the SPA; files land under a `user_id`-scoped S3 prefix. Accept PDF/DOCX.
2. **Event-driven parse trigger** (FR-1.3): S3 `ObjectCreated` event → `resume-parse` Lambda.
3. **Textract extraction** (FR-1.4): extract contact info, summary, skills, experience, education.
4. **Section classification** (FR-1.5): **heuristic-first** (regex/keyword/layout rules), **Bedrock Nova Lite fallback** only for low-confidence or ambiguous blocks (NFR-2, NFR-6, and the BRD's Textract-misclassification risk mitigation).
5. **Persist structured data** (FR-1.6): write nested fields to DynamoDB keyed by `user_id` + `RESUME#<id>`.
6. **View & field-level edit** (FR-1.7): `resume-crud` Lambda for `GET`/`PATCH`; React editor form that updates single fields without re-upload.
7. **On-demand PDF render + download** (FR-1.8): `resume-render` Lambda generates a PDF from structured data at request time (no pre-caching — Section 3.2). Return via presigned URL.
8. **Public share link** (FR-1.9): generate an unguessable slug (UUIDv4), store it, expose a **separate read-only** endpoint that resolves via `share-slug-index` and returns only render-safe fields — no `user_id`, no auth data (NFR-4, and the public-link-exposure risk mitigation).
9. **Multiple versions** (FR-1.10): list/create/duplicate resumes per user via the `begins_with RESUME#` query.

**Definition of done:** a user can upload a real resume, watch it get parsed and classified, edit fields, download a clean PDF, generate a working public link, and keep several versions — all with no PII in CloudWatch and no public S3 access.

*Note on the `user_id` abstraction:* implement all data access through a single `get_current_user()` seam that returns a fixed dev id in Phase 1. Phase 2 replaces its body with the Cognito claim. Do not scatter the id through handlers.

---

### Phase 2 — Authentication & multi-user (resolves BRD open item)
*Goal: turn the single-user slice into a real multi-user app before anything goes public.*

- `auth-stack`: Cognito user pool + app client; hosted UI or a custom React auth flow.
- API Gateway Cognito JWT authorizer on all authenticated routes; the public share endpoint stays unauthenticated by design.
- Replace the `get_current_user()` seam with the verified Cognito `sub` claim.
- Re-verify NFR-4: confirm the public path still exposes nothing tied to identity.

**Definition of done:** two separate accounts see only their own resumes; the public share link still works with no login; authenticated routes reject unsigned requests.

---

### Phase 3 — Cover Letter Generator (Feature 2)
*Goal: first pure-generative feature; reuse Phase 1 patterns. (Fills a BRD "architecture pending" open item.)*

Maps FR-2.1–FR-2.4.

- Select an existing resume + target role/JD (FR-2.1) — reuse the resume-list query.
- `coverletter-gen` Lambda calls Bedrock (Nova Lite default) with resume + role context to draft the letter (FR-2.2). Apply a **Bedrock Guardrail** here (Responsible-AI mapping).
- Edit & save the draft as a `COVERLETTER#<id>` item (FR-2.3) — reuse the CRUD pattern.
- On-demand render/download (FR-2.4) — reuse the `resume-render` approach.

**Definition of done:** from a stored resume + a pasted JD, the user gets an editable, downloadable tailored cover letter persisted under their account.

---

### Phase 4 — CV/Resume Scoring, multi-agent (Feature 3)
*Goal: the technical centerpiece and the strongest AIF-C01 "Applications of Foundation Models" artifact. Most complex phase — budget accordingly.*

Maps FR-3.1–FR-3.7. Orchestrated by **LangGraph inside a single Lambda** (FR-3.7).

- Role dropdown (AI Engineer, BE, FE, BA…) (FR-3.1).
- **Agent 1 — Role Analyzer** (Bedrock Nova Lite): key requirements for the role (FR-3.2).
- **Agent 2 — Keyword Extractor** (Bedrock Nova Lite): distill into a structured keyword list (FR-3.3).
- **Agent 3 — Scorer** (deterministic Lambda logic, **no LLM**): match resume content against keywords (FR-3.4) — directly serves the explainability requirement NFR-6.
- Return numeric score + matched/missing breakdown (FR-3.5); persist as `SCORE#<resumeId>#<id>` (FR-3.6).
- **Packaging risk (BRD Risk #5):** if the LangGraph zip exceeds Lambda's size limit, switch that function to a **container image** deployment. CDK supports `DockerImageFunction` — plan for it from the start of this phase so it's a config flip, not a redesign.

**Definition of done:** selecting a role returns a deterministic, inspectable score with a matched/missing keyword breakdown, produced by the three-agent LangGraph pipeline and stored against the resume.

---

### Phase 5 — LinkedIn Analyzer (Feature 4)
*Goal: lowest-complexity feature; a fast win. (Fills a BRD "architecture pending" open item.)*

Maps FR-4.1–FR-4.3.

- Manual paste of profile text (About/Experience/Skills) — **no scraping** (FR-4.1, Section 8 ToS constraint).
- `linkedin-analyze` Lambda → Bedrock analysis for completeness/quality (FR-4.2), behind a Guardrail.
- Return actionable suggestions: missing sections, weak phrasing (FR-4.3).

**Definition of done:** pasted profile text yields concrete, specific improvement suggestions; nothing is scraped or stored beyond what the feature needs.

---

### Phase 6 — Interview Practice (Feature 5) + voice stretch
*Goal: last core feature; conversational Bedrock. (Fills a BRD "architecture pending" open item.)*

Maps FR-5.1–FR-5.4.

- Select role/track (FR-5.1).
- `interview-session` Lambda runs a text-based simulated interview via Bedrock, maintaining turn state in DynamoDB under `INTERVIEW#<id>` (FR-5.2).
- Feedback on each response (FR-5.3).
- **Stretch (FR-5.4):** voice loop with Amazon Transcribe (speech→text) and Amazon Polly (text→speech). Keep behind a feature flag; ship text MVP first.

**Definition of done:** a full text interview with per-answer feedback; voice deferred behind a flag until the text flow is solid.

---

### Phase 7 — Responsible AI, governance & launch hardening (resolves remaining open items)
*Goal: close every BRD open item and make it safe to expose publicly.*

- **Consolidated IAM policy review** across all five features (BRD open item) — audit synthesized policies, confirm zero wildcards (NFR-3).
- **Bedrock Guardrails** applied consistently to all generative endpoints (Responsible-AI mapping).
- **CloudWatch billing alarm** before any public-facing deployment (BRD open item + Bedrock-cost risk).
- **CloudTrail** enabled (Security/Governance mapping — BRD had it "planned").
- Final **privacy audit**: grep logs/log config to confirm no resume/PII content anywhere (NFR-1); confirm S3 Block Public Access intact (NFR-4).
- Write the architecture README + diagrams that make this a credible portfolio artifact (Objective #2).

**Definition of done:** all Section 11 open items closed; billing alarm live; guardrails on every LLM path; documented architecture published.

---

## 5. Suggested sequencing & effort shape

The phases are strictly ordered 0 → 1 → 2 first (foundation, the proving slice, then auth). After Phase 2, Phases 3–6 are independent and could be reordered, but the recommended order is by ascending complexity to keep momentum: **Cover Letter (3) → LinkedIn (5, easy) → Interview text (6) → Scoring (4, hardest) → voice + hardening (7)** is a valid alternative if you want an easy win before the LangGraph work. The default order in Section 4 instead front-loads the hardest feature (Scoring) right after auth while your architectural memory is freshest — pick based on your energy for the multi-agent work.

Relative effort (not calendar estimates — you're a solo dev): Phase 1 is the largest single chunk because it establishes every reusable pattern; Phase 4 is the second largest; Phases 3 and 5 are small once Phase 1's patterns exist.

---

## 6. AIF-C01 checkpoints (Objective #3)

Tie a certification-domain note to each phase so the portfolio artifact demonstrably maps to the exam (BRD Section 9):

- **Phase 1** → *Fundamentals of AI/ML* (Textract classification, heuristic rationale).
- **Phases 1–6** → *Fundamentals of Generative AI* (Bedrock across features).
- **Phase 4** → *Applications of Foundation Models* (multi-agent LangGraph pipeline).
- **Phases 3–7** → *Guidelines for Responsible AI* (Guardrails, deterministic scoring, no wildcard IAM).
- **Phases 2 & 7** → *Security, Compliance & Governance* (Cognito, least privilege, CloudTrail, S3 BPA, no PII logging).

Keep a short `docs/aif-c01-mapping.md` and check off each item as you ship — it doubles as interview talking points.

---

## 7. Cross-cutting definition of done (every phase)

Before calling any phase complete:

- No `Resource: "*"` in any synthesized IAM policy (NFR-3).
- No resume/PII content in CloudWatch — only operational/error logs (NFR-1).
- S3 Block Public Access still enabled; public sharing only via the dedicated read-only slug path (NFR-4).
- New Lambdas default to Nova Lite; any Nova Pro use is justified in a code comment (NFR-2).
- Shared infra reused, not duplicated (NFR-7).
- The feature's FR IDs all demonstrably pass a manual end-to-end test.

---

## 8. Immediate next actions

1. Create the monorepo and scaffold the CDK app (`infra/`) and Vite React app (`web/`).
2. Implement and `cdk deploy` the `shared-stack` (Phase 0) into `ap-southeast-1`.
3. Get the placeholder SPA live over CloudFront.
4. Start Phase 1 at step 1 (presigned S3 upload) and work down the chain.

When you're ready, I can generate the Phase 0 scaffold — the CDK `shared-stack`, the repo skeleton, and the presigned-upload flow — as working starter code.
