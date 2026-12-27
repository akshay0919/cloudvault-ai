# Architecture Decision Records

## ADR-001: Direct-to-S3 Presigned Uploads
- **Decision**: Upload files directly from the browser to Amazon S3 using short-lived presigned `PUT` URLs instead of proxying binary payloads through API Gateway / Lambda.
- **Rationale**: Avoids API Gateway's 10 MB payload limit, reduces Lambda memory/timeout costs, and supports native upload progress tracking.

## ADR-002: Split Control Plane (Lambda) and AI Service (FastAPI)
- **Decision**: Keep CRUD, presigning, and storage queries in lightweight AWS Lambda functions while isolating document parsing and Bedrock inference in FastAPI.
- **Rationale**: Keeps user-facing API latency low and isolates heavier document-extraction dependencies (`pypdf`, `python-docx`) from Lambda bundles.

## ADR-003: Explicit Frontend Routes + Mock Fallback Boundary
- **Decision**: Use explicit `/`, `/dashboard`, `/documents`, `/settings`, and `/sign-in` routes in Next.js App Router, and switch cleanly between in-memory mocks and live AWS services via `env.useMocks`.
- **Rationale**: Enables realistic UI development without AWS credentials while keeping production API/Auth code paths identical.
