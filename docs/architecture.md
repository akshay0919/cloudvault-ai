# CloudVault AI Architecture

## Overview

CloudVault AI separates user-facing web delivery, transactional control-plane APIs, and AI inference into three focused layers:

- **Frontend (`frontend/`)**: Next.js App Router (TypeScript, Tailwind CSS, shadcn/ui, TanStack Query) authenticated with Amazon Cognito via AWS Amplify.
- **Control Plane (`backend/lambda/`)**: Stateless Python AWS Lambda handlers behind Amazon API Gateway handling presigned S3 upload URLs, document listing/stats, storage metrics, and metadata updates.
- **AI Service (`backend/fastapi/`)**: Python FastAPI microservice responsible for reading uploaded objects from S3, extracting text, and invoking Amazon Bedrock (`bedrock-runtime`) to produce structured summaries.

## Upload & Summarization Flow

1. User signs in via Amazon Cognito and obtains a JWT access token.
2. Frontend requests `POST /documents/upload-url` with filename, MIME type, and size.
3. Upload Lambda creates a `Uploaded` record in DynamoDB and returns a 5-minute S3 presigned `PUT` URL scoped to `users/{userId}/documents/{documentId}/{fileName}`.
4. Browser uploads the file directly to S3 with upload progress tracking.
5. Frontend calls `POST /documents/{id}/complete`, which verifies the S3 object exists, transitions status to `Processing`, and triggers the FastAPI summarization endpoint.
6. FastAPI extracts document text, invokes Amazon Bedrock, stores the summary in DynamoDB, and marks the document `Summarized`.
