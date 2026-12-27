from __future__ import annotations

from pydantic import BaseModel, Field


class SummarizeDocumentRequest(BaseModel):
    user_id: str = Field(..., alias="userId", min_length=1)
    s3_key: str = Field(..., alias="s3Key", min_length=1)
    file_name: str = Field(..., alias="fileName", min_length=1)

    model_config = {"populate_by_name": True}


class DocumentSummaryResponse(BaseModel):
    document_id: str = Field(..., alias="documentId")
    summary: str
    key_points: list[str] = Field(..., alias="keyPoints")
    model_id: str = Field(..., alias="modelId")
    generated_at: str = Field(..., alias="generatedAt")

    model_config = {"populate_by_name": True}
