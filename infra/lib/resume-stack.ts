import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { FeatureStackProps } from './feature-props';

/**
 * Phase 1 — Resume Builder, the critical vertical slice (Feature 1, FR-1.1–1.10).
 * Proves every pattern the other features reuse: presigned upload, S3 event ->
 * parse, Textract + heuristic-first classification, single-table persistence,
 * field-level CRUD, on-demand PDF render, and the public share-slug path.
 *
 * Lambdas (source under services/):
 *   - resume-parse   S3 ObjectCreated -> Textract -> classify -> DynamoDB
 *   - resume-crud    GET/PATCH structured fields (FR-1.7); versions (FR-1.10)
 *   - resume-render  on-demand PDF from structured data (FR-1.8)
 *   plus an unauthenticated share-resolve route via `share-slug-index` (FR-1.9)
 */
export class ResumeStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: FeatureStackProps) {
    super(scope, id, props);

    // TODO(Phase 1):
    //   - PythonFunction resume-parse; bucket.grantRead + table.grantWriteData
    //   - bucket S3 notification (ObjectCreated, user-uploads prefix) -> parse
    //   - resume-crud on props.shared.api /resumes routes; grantReadWriteData
    //   - resume-render; grant presigned PUT for the rendered PDF
    //   - public GET /r/{slug} resolving via share-slug-index (no authorizer)
  }
}
