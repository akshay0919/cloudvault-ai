# CloudVault AI

Production-oriented SaaS platform for encrypted cloud document management and AI-powered summarization on AWS.

## Tech Stack

- **Frontend**: Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, AWS Amplify
- **Control Plane**: Python, AWS Lambda, Amazon API Gateway, Amazon Cognito, Amazon S3, Amazon DynamoDB
- **AI Service**: Python, FastAPI, Amazon Bedrock (`bedrock-runtime`), Amazon CloudWatch

## Repository Structure

```text
cloudvault-ai/
├── frontend/          # Next.js App Router web application
├── backend/
│   ├── lambda/        # AWS Lambda handlers (upload, documents, metadata, auth, common)
│   └── fastapi/       # FastAPI AI summarization service (Amazon Bedrock)
├── infra/             # IAM trust roles, least-privilege policies, AWS topology
├── docs/              # Architecture, API, database, deployment, and ADR docs
└── .github/workflows/ # CI validation pipeline
```

## Local Development

### Frontend

```bash
cd frontend
cp .env.local.example .env.local
pnpm install
pnpm dev
```

By default (`NEXT_PUBLIC_USE_MOCKS=true`), the frontend runs against an in-memory mock repository so you can explore `/`, `/dashboard`, `/documents`, `/settings`, and `/sign-in` without AWS credentials.

### FastAPI AI Service

```bash
cd backend/fastapi
cp .env.example .env
python -m venv .venv
# Activate venv, then:
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Documentation

- [Architecture Overview](docs/architecture.md)
- [API Specification](docs/api.md)
- [DynamoDB Schema](docs/database.md)
- [AWS Deployment Guide](docs/deployment.md)
- [Architecture Decisions](docs/decisions.md)
