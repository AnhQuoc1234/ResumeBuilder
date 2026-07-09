import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { FeatureStackProps } from './feature-props';

/**
 * Phase 3 — Cover Letter Generator (Feature 2, FR-2.1–2.4). First pure-generative
 * feature; reuses Phase 1 patterns (resume-list query, CRUD, on-demand render).
 *
 * Lambda: coverletter-gen — Bedrock (Nova Lite default) drafts from resume +
 * target role/JD, behind a Bedrock Guardrail. Persisted as COVERLETTER#<id>.
 */
export class CoverLetterStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: FeatureStackProps) {
    super(scope, id, props);

    // TODO(Phase 3):
    //   - coverletter-gen Lambda; grant bedrock:InvokeModel (scoped to the model)
    //   - table.grantReadWriteData for read resume + write COVERLETTER#<id>
    //   - POST /coverletters route on props.shared.api (Cognito authorizer)
  }
}
