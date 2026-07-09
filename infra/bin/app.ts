#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';

import { SharedStack } from '../lib/shared-stack';
import { ResumeStack } from '../lib/resume-stack';
import { CoverLetterStack } from '../lib/coverletter-stack';
import { ScoringStack } from '../lib/scoring-stack';
import { LinkedInStack } from '../lib/linkedin-stack';
import { InterviewStack } from '../lib/interview-stack';
import { AuthStack } from '../lib/auth-stack';

const app = new cdk.App();

// Region locked to Singapore per BRD Section 8 / NFR-5.
const env: cdk.Environment = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: app.node.tryGetContext('region') ?? 'ap-southeast-1',
};

const prefix = 'AiCareerToolkit';

// Phase 0 — shared infrastructure every feature plugs into (NFR-7).
const shared = new SharedStack(app, `${prefix}-Shared`, { env });

// Phase 2 — Cognito. Introduced after the Phase 1 vertical slice is proven.
const auth = new AuthStack(app, `${prefix}-Auth`, { env, shared });

// Phase 1 — the critical Resume Builder vertical slice (Feature 1).
new ResumeStack(app, `${prefix}-Resume`, { env, shared, auth });

// Phase 3 — Cover Letter Generator (Feature 2).
new CoverLetterStack(app, `${prefix}-CoverLetter`, { env, shared, auth });

// Phase 4 — CV/Resume Scoring, LangGraph multi-agent (Feature 3).
new ScoringStack(app, `${prefix}-Scoring`, { env, shared, auth });

// Phase 5 — LinkedIn Analyzer (Feature 4).
new LinkedInStack(app, `${prefix}-LinkedIn`, { env, shared, auth });

// Phase 6 — Interview Practice + voice stretch (Feature 5).
new InterviewStack(app, `${prefix}-Interview`, { env, shared, auth });

app.synth();
