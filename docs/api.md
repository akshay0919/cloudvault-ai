# API Specification

All protected routes require an `Authorization: Bearer <CognitoAccessToken>` header verified by API Gateway.

## Control Plane (API Gateway -> Lambda)

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/documents` | List authenticated user documents (`status`, `search`, `limit`) |
| `GET` | `/documents/stats` | Return total documents, monthly additions, AI summaries, recent uploads |
| `POST` | `/documents/upload-url` | Generate presigned S3 `PUT` URL and create `Uploaded` metadata item |
| `POST` | `/documents/{id}/complete` | Verify S3 upload, set status `Processing`, trigger summarization |
| `GET` | `/documents/{id}` | Fetch a single document record |
| `DELETE` | `/documents/{id}` | Delete S3 object and DynamoDB metadata record |
| `GET` | `/storage/usage` | Aggregate storage usage by file category |

## AI Service (FastAPI)

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Service health probe |
| `POST` | `/api/v1/documents/{document_id}/summarize` | Extract S3 text and generate summary via Amazon Bedrock |
| `GET` | `/documents/{document_id}/summary` | Retrieve generated summary from DynamoDB |
