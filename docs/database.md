# Database Design (Amazon DynamoDB)

## `cloudvault-documents`

Stores per-user document metadata with natural tenant isolation via partition key.

- **Partition Key**: `userId` (String — Cognito `sub`)
- **Sort Key**: `documentId` (String — `doc_<hex>`)
- **Attributes**:
  - `name` (String)
  - `type` (`PDF` | `DOCX` | `XLSX` | `PPTX` | `TXT` | `PNG`)
  - `contentType` (String)
  - `sizeBytes` (Number)
  - `uploadedAt` (String — ISO 8601 UTC)
  - `status` (`Uploaded` | `Processing` | `Summarized` | `Failed`)
  - `s3Key` (String — `users/{userId}/documents/{documentId}/{name}`)

## `cloudvault-summaries`

Stores structured Amazon Bedrock summaries keyed by document identifier.

- **Partition Key**: `documentId` (String)
- **Attributes**:
  - `summary` (String)
  - `keyPoints` (List of Strings)
  - `modelId` (String)
  - `generatedAt` (String — ISO 8601 UTC)
