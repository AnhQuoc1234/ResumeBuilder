import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
// import * as cognito from 'aws-cdk-lib/aws-cognito';
// import * as apigw from 'aws-cdk-lib/aws-apigateway';
import { SharedStack } from './shared-stack';

export interface AuthStackProps extends cdk.StackProps {
  shared: SharedStack;
}

/**
 * Phase 2 — Cognito. Deliberately introduced *after* the Phase 1 vertical slice
 * so Phase 1 can run against a fixed dev `user_id`. Because all data access goes
 * through a single `get_current_user()` seam (shared/auth.py), swapping the dev
 * id for the verified Cognito `sub` claim is a contained change.
 *
 * The public share endpoint (FR-1.9) stays unauthenticated by design.
 */
export class AuthStack extends cdk.Stack {
  // public readonly userPool: cognito.UserPool;
  // public readonly authorizer: apigw.CognitoUserPoolsAuthorizer;

  constructor(scope: Construct, id: string, props: AuthStackProps) {
    super(scope, id, props);

    // TODO(Phase 2):
    //   - Cognito user pool + app client (hosted UI or custom React auth flow)
    //   - CognitoUserPoolsAuthorizer bound to props.shared.api
    //   - expose the authorizer so authenticated feature routes attach to it
    //   - re-verify NFR-4: the public path exposes nothing tied to identity
  }
}
