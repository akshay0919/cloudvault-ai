# AWS Infrastructure Topology

CloudVault AI runs a serverless-first AWS architecture designed for tenant isolation and low operational overhead:

1. **Identity & Edge**: Amazon Cognito User Pools issue JWTs verified by Amazon API Gateway HTTP API JWT Authorizers.
2. **Direct Storage**: Clients request short-lived S3 presigned `PUT` URLs from Lambda (`backend/lambda/upload`) and upload objects directly to Amazon S3 under `users/{userId}/documents/{documentId}/{fileName}`.
3. **Metadata Store**: Amazon DynamoDB stores per-user document metadata (`cloudvault-documents`) and generated summaries (`cloudvault-summaries`).
4. **AI Processing**: FastAPI (`backend/fastapi`) extracts document text from S3 and invokes Amazon Bedrock (`bedrock-runtime:converse`) using scoped IAM task permissions.
5. **Observability**: Lambda and FastAPI emit structured JSON logs to Amazon CloudWatch Logs.
