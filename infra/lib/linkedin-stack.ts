import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { FeatureStackProps } from './feature-props';

/**
 * Phase 5 — LinkedIn Analyzer (Feature 4, FR-4.1–4.3). Lowest-complexity feature.
 * Manual paste of profile text only — NO scraping (ToS constraint, Section 8).
 *
 * Lambda: linkedin-analyze — Bedrock completeness/quality analysis behind a
 * Guardrail; returns actionable suggestions (missing sections, weak phrasing).
 * Stores nothing beyond what the feature needs.
 */
export class LinkedInStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: FeatureStackProps) {
    super(scope, id, props);

    // TODO(Phase 5):
    //   - linkedin-analyze Lambda; grant bedrock:InvokeModel (scoped)
    //   - POST /linkedin/analyze route on props.shared.api (Cognito authorizer)
  }
}
