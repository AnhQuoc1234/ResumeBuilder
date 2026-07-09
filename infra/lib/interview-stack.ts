import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { FeatureStackProps } from './feature-props';

/**
 * Phase 6 — Interview Practice + voice stretch (Feature 5, FR-5.1–5.4).
 * Conversational Bedrock; turn state kept in DynamoDB under INTERVIEW#<id>.
 * Ship the text MVP first; keep the voice loop (Transcribe + Polly, FR-5.4)
 * behind a feature flag.
 *
 * Lambda: interview-session — runs the simulated interview, gives per-answer
 * feedback (FR-5.3).
 */
export class InterviewStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: FeatureStackProps) {
    super(scope, id, props);

    // TODO(Phase 6):
    //   - interview-session Lambda; grant bedrock:InvokeModel (scoped)
    //   - table.grantReadWriteData for INTERVIEW#<id> turn state
    //   - POST /interview/{action} routes on props.shared.api (Cognito authorizer)
    //   - voice loop (Transcribe/Polly) behind a feature flag, text MVP first
  }
}
