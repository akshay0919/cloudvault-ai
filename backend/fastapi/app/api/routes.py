from __future__ import annotations

from functools import lru_cache

from fastapi import APIRouter, Depends, HTTPException, status

from app.models.summary import DocumentSummaryResponse, SummarizeDocumentRequest
from app.services.bedrock import BedrockSummarizationService

router = APIRouter()


@lru_cache(maxsize=1)
def get_bedrock_service() -> BedrockSummarizationService:
    return BedrockSummarizationService()


@router.get("/health", tags=["health"])
async def health_check() -> dict[str, str]:
    return {"status": "ok"}


@router.post(
    "/api/v1/documents/{document_id}/summarize",
    response_model=DocumentSummaryResponse,
    status_code=status.HTTP_200_OK,
    tags=["summaries"],
)
async def summarize_document(
    document_id: str,
    payload: SummarizeDocumentRequest,
    service: BedrockSummarizationService = Depends(get_bedrock_service),
) -> DocumentSummaryResponse:
    try:
        return service.summarize_document(
            document_id=document_id,
            user_id=payload.user_id,
            s3_key=payload.s3_key,
            file_name=payload.file_name,
        )
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(exc)) from exc


@router.get(
    "/documents/{document_id}/summary",
    response_model=DocumentSummaryResponse,
    status_code=status.HTTP_200_OK,
    tags=["summaries"],
)
async def get_document_summary(
    document_id: str,
    service: BedrockSummarizationService = Depends(get_bedrock_service),
) -> DocumentSummaryResponse:
    summary = service.get_summary(document_id)
    if not summary:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Document summary not found.")
    return summary
