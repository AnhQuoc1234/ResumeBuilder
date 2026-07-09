# ADR 0001 — Infrastructure as Code: AWS CDK (TypeScript)

- **Status:** Accepted (roadmap v1.0, 2026-07-09)
- **Context:** The BRD left the IaC tool open. Options were AWS CDK, SAM, and
  Terraform for a solo-developer serverless portfolio project.
- **Decision:** AWS CDK in TypeScript.
- **Rationale:** L2/L3 constructs collapse a feature's plumbing into a few lines;
  compile-time checking of infra; easy least-privilege grants
  (`table.grantReadWriteData(fn)` generates a scoped policy — serves NFR-3); one
  TypeScript toolchain shared with the frontend. SAM is YAML-heavy for
  multi-agent + CloudFront/S3 wiring; Terraform adds a second toolchain and is
  verbose for pure serverless.
- **Consequences:** All AWS resources exist in the CDK app (`infra/`); no
  click-ops ships. CI runs `cdk synth` on PRs and rejects `Resource: "*"`.
