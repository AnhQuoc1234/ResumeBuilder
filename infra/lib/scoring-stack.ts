import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { FeatureStackProps } from './feature-props';

/**
 * Phase 4 — CV/Resume Scoring, the multi-agent centerpiece (Feature 3,
 * FR-3.1–3.7). LangGraph orchestration inside a single Lambda:
 *   Agent 1 Role Analyzer   (Bedrock Nova Lite) -> role requirements
 *   Agent 2 Keyword Extractor(Bedrock Nova Lite) -> structured keyword list
 *   Agent 3 Scorer          (deterministic, NO LLM) -> match + explainability (NFR-6)
 * Result persisted as SCORE#<resumeId>#<id> (FR-3.6).
 *
 * Packaging risk (BRD Risk #5): if the LangGraph bundle exceeds Lambda's zip
 * limit, flip scoring-graph to a container image (`DockerImageFunction`). Plan
 * for it from the start so it is a config change, not a redesign.
 */
export class ScoringStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: FeatureStackProps) {
    super(scope, id, props);

    // TODO(Phase 4):
    //   - scoring-graph Lambda (PythonFunction; container fallback ready)
    //   - grant bedrock:InvokeModel for the two LLM agents only
    //   - table.grantReadWriteData for read resume + write SCORE#<resumeId>#<id>
    //   - POST /scores route on props.shared.api (Cognito authorizer)
  }
}
