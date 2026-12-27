# Deployment Guide

## 1. AWS Prerequisites

1. Create an S3 bucket for documents with Block Public Access enabled and CORS allowing `PUT` from your frontend origin.
2. Create DynamoDB tables `cloudvault-documents` (`userId` PK, `documentId` SK) and `cloudvault-summaries` (`documentId` PK).
3. Create an Amazon Cognito User Pool and App Client (email login enabled).
4. Enable model access in Amazon Bedrock for `anthropic.claude-3-5-sonnet-20241022-v2:0` in your target region.
5. Attach the IAM policies in `infra/policies/` to the Lambda and FastAPI execution roles in `infra/iam/`.

## 2. Backend Deployment

- **Lambda**: Package `backend/lambda/common` together with each function directory (`upload`, `documents`, `metadata`, `auth`) and deploy behind API Gateway HTTP API with a Cognito JWT Authorizer.
- **FastAPI**: Deploy `backend/fastapi` (ECS Fargate / App Runner / Lambda Web Adapter) with environment variables from `backend/fastapi/.env.example`.

## 3. Frontend Deployment

Configure environment variables from `frontend/.env.local.example`:
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_USE_MOCKS=false`
- `NEXT_PUBLIC_AWS_REGION`
- `NEXT_PUBLIC_S3_BUCKET_NAME`
- `NEXT_PUBLIC_COGNITO_USER_POOL_ID`
- `NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID`

Run `pnpm install && pnpm build` inside `frontend/` and deploy to Vercel or AWS Amplify Hosting.
