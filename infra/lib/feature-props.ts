import * as cdk from 'aws-cdk-lib';
import { SharedStack } from './shared-stack';
import { AuthStack } from './auth-stack';

/**
 * Common props for every feature stack: a reference to the shared foundation
 * (bucket, table, api) and to auth (Cognito authorizer, wired from Phase 2 on).
 * Feature stacks add their own Lambdas + routes onto these — never duplicating
 * the shared resources (NFR-7).
 */
export interface FeatureStackProps extends cdk.StackProps {
  shared: SharedStack;
  auth: AuthStack;
}

/**
 * Least-privilege helper pattern (NFR-3). Every feature Lambda gets its own
 * role and only the scoped grants it needs — e.g. `table.grantReadWriteData(fn)`
 * and `bucket.grantRead(fn)` — never a wildcard resource ARN. CI rejects any
 * synthesized policy containing `Resource: "*"`.
 */
