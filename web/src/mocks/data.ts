// Demo data for the local UI. Swapped for real API calls (src/api/client.ts)
// once the backend is deployed. Shapes mirror shared/models.py.

export interface Experience {
  company: string;
  title: string;
  start: string;
  end: string;
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  start: string;
  end: string;
}

export interface Resume {
  id: string;
  label: string; // version name, e.g. "AI Engineer — v2"
  updated: string;
  score?: number;
  shareSlug?: string;
  contact: { name: string; email: string; phone: string; location: string; links: string[] };
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
}

export const RESUMES: Resume[] = [
  {
    id: 'a1b2c3',
    label: 'AI Engineer — v2',
    updated: '2 hours ago',
    score: 82,
    shareSlug: 'k7m2-qp9x-4wla',
    contact: {
      name: 'Vuong Quoc Anh',
      email: 'anh@example.com',
      phone: '+84 90 123 4567',
      location: 'Ho Chi Minh City, VN',
      links: ['github.com/vuongqa', 'linkedin.com/in/vuongqa'],
    },
    summary:
      'AI Engineer with 4+ years building production ML and serverless systems on AWS. Focused on applied generative AI, retrieval pipelines, and cost-aware model selection.',
    skills: ['Python', 'AWS Lambda', 'Amazon Bedrock', 'LangGraph', 'DynamoDB', 'React', 'TypeScript', 'Textract', 'CDK'],
    experience: [
      {
        company: 'Fintech Co.',
        title: 'Machine Learning Engineer',
        start: '2023',
        end: 'Present',
        bullets: [
          'Shipped a document-understanding pipeline (Textract + Bedrock) cutting manual review 60%.',
          'Designed a multi-agent scoring service on LangGraph running inside Lambda.',
          'Cut inference cost 40% by routing to Nova Lite with deterministic fallbacks.',
        ],
      },
      {
        company: 'StartupX',
        title: 'Backend Engineer',
        start: '2021',
        end: '2023',
        bullets: [
          'Built event-driven services on API Gateway + Lambda + DynamoDB single-table.',
          'Owned least-privilege IAM and CI/CD with AWS CDK.',
        ],
      },
    ],
    education: [{ school: 'HCMC University of Technology', degree: 'B.Eng, Computer Science', start: '2016', end: '2020' }],
  },
  {
    id: 'd4e5f6',
    label: 'Backend Engineer — v1',
    updated: 'yesterday',
    score: 74,
    contact: {
      name: 'Vuong Quoc Anh',
      email: 'anh@example.com',
      phone: '+84 90 123 4567',
      location: 'Ho Chi Minh City, VN',
      links: ['github.com/vuongqa'],
    },
    summary: 'Backend engineer specializing in serverless AWS architectures and event-driven design.',
    skills: ['Python', 'Go', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'Docker'],
    experience: [
      {
        company: 'StartupX',
        title: 'Backend Engineer',
        start: '2021',
        end: '2023',
        bullets: ['Built REST APIs serving 2M requests/day.', 'Introduced infra-as-code with CDK.'],
      },
    ],
    education: [{ school: 'HCMC University of Technology', degree: 'B.Eng, Computer Science', start: '2016', end: '2020' }],
  },
];

export const ROLES = ['AI Engineer', 'Backend Engineer', 'Frontend Engineer', 'Business Analyst', 'Data Scientist'];

export interface ScoreResult {
  score: number;
  role: string;
  matched: string[];
  missing: string[];
  categories: { name: string; value: number }[];
}

export const SAMPLE_SCORE: ScoreResult = {
  score: 82,
  role: 'AI Engineer',
  matched: ['Python', 'Amazon Bedrock', 'LangGraph', 'AWS Lambda', 'DynamoDB', 'Textract', 'RAG', 'Prompt engineering'],
  missing: ['SageMaker', 'Model evaluation', 'Vector databases', 'MLOps'],
  categories: [
    { name: 'Core skills', value: 88 },
    { name: 'Experience match', value: 79 },
    { name: 'Keywords', value: 84 },
    { name: 'Impact & metrics', value: 72 },
  ],
};

export const SAMPLE_COVER_LETTER = `Dear Hiring Manager,

I'm excited to apply for the AI Engineer role at your team. Over the past four years I've built production generative-AI and serverless systems on AWS — most recently a document-understanding pipeline combining Amazon Textract and Bedrock that reduced manual review by 60%.

Your emphasis on applied foundation-model work maps closely to my experience designing a multi-agent scoring service on LangGraph, running entirely inside Lambda with deterministic, explainable fallbacks. I care deeply about cost-aware model selection and responsible-AI guardrails, and I'd bring that same discipline to your platform.

I'd welcome the chance to discuss how I can help ship reliable, inspectable AI features to your users.

Best regards,
Vuong Quoc Anh`;

export interface Suggestion {
  severity: 'strong' | 'improve' | 'missing';
  title: string;
  detail: string;
}

export const LINKEDIN_SUGGESTIONS: Suggestion[] = [
  { severity: 'missing', title: 'No headline metrics', detail: 'Your About section describes responsibilities but no measurable impact. Add 2–3 quantified wins (%, scale, cost).' },
  { severity: 'improve', title: 'Weak opening line', detail: '“Experienced engineer…” is generic. Lead with your specialty: “AI Engineer shipping generative-AI features on AWS.”' },
  { severity: 'improve', title: 'Skills not prioritized', detail: 'Reorder skills so Bedrock, LangGraph, and Python appear first — recruiters scan the top 3.' },
  { severity: 'strong', title: 'Clear experience timeline', detail: 'Roles and dates are consistent and easy to follow. Keep this structure.' },
];

export interface Turn {
  role: 'bot' | 'user';
  text: string;
  feedback?: string;
}

export const INTERVIEW_SEED: Turn[] = [
  {
    role: 'bot',
    text: "Welcome! Let's run a mock interview for the AI Engineer track. First question: Walk me through how you'd design a resume-scoring service that must be explainable rather than an opaque LLM judgment.",
  },
];

export const INTERVIEW_FEEDBACK =
  'Good structure — you separated deterministic scoring from LLM keyword extraction, which directly addresses explainability. To go further, mention how you would test the scorer against a labeled set and surface the matched/missing breakdown to the user.';
