import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as apigw from 'aws-cdk-lib/aws-apigateway';
import * as logs from 'aws-cdk-lib/aws-logs';
// import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
// import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';

/**
 * Phase 0 foundation. Owns the single set of shared resources every feature
 * reuses (NFR-7): one bucket, one DynamoDB table, one REST API, one CloudFront
 * distribution, one baseline log configuration. Feature stacks receive this via
 * props and attach their own Lambdas/routes — they never redefine these.
 */
export class SharedStack extends cdk.Stack {
  /** Uploads + rendered artifacts, keyed under a `user_id`-scoped prefix. */
  public readonly bucket: s3.Bucket;

  /** Single-table design (Section 3): PK `user_id`, SK `type#id`, GSI `share-slug-index`. */
  public readonly table: dynamodb.Table;

  /** Shared REST API root; each feature stack mounts its resources under it. */
  public readonly api: apigw.RestApi;

  constructor(scope: Construct, id: string, props: cdk.StackProps) {
    super(scope, id, props);

    // S3 — Block Public Access ON (NFR-4). Public sharing is a separate
    // read-only slug path, never a public bucket.
    this.bucket = new s3.Bucket(this, 'AssetsBucket', {
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    // DynamoDB single table (Section 3). Nested maps/lists, not JSON blobs, so
    // individual fields update without a full rewrite (FR-1.7).
    this.table = new dynamodb.Table(this, 'Table', {
      partitionKey: { name: 'user_id', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'sk', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      pointInTimeRecovery: true,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    // GSI powering the public read-only resume view (FR-1.9) without exposing
    // user_id or scanning the table.
    this.table.addGlobalSecondaryIndex({
      indexName: 'share-slug-index',
      partitionKey: { name: 'share_slug', type: dynamodb.AttributeType.STRING },
      projectionType: dynamodb.ProjectionType.INCLUDE,
      nonKeyAttributes: ['sk', 'render_fields'],
    });

    // Shared REST API root. Feature stacks add resources/methods under this.
    this.api = new apigw.RestApi(this, 'Api', {
      restApiName: 'ai-career-toolkit',
      deployOptions: { stageName: 'v1' },
    });

    // TODO(Phase 0): CloudFront distribution fronting the SPA.
    //   - S3 origin via Origin Access Control (bucket stays private, NFR-4)
    //   - default behavior -> SPA; `/v1/*` behavior -> the REST API above
    //   - deploy the placeholder React build to prove the frontend pipeline
    // this.distribution = new cloudfront.Distribution(this, 'Distribution', { ... });

    // Baseline log group. No-PII logging convention (NFR-1) is enforced in the
    // shared Python logging helper, not here — this just sets retention.
    new logs.LogGroup(this, 'BaselineLogGroup', {
      retention: logs.RetentionDays.ONE_MONTH,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });
  }
}
