from __future__ import annotations

import json
import logging
from datetime import datetime, timezone

import boto3

from app.models.summary import DocumentSummaryResponse
from app.prompts.summarize import SYSTEM_PROMPT, build_summarization_prompt
from app.services.extractor import DocumentExtractor
from app.utils.config import get_settings

logger = logging.getLogger(__name__)


class BedrockSummarizationService:
    """Generates structured document summaries with Amazon Bedrock and persists metadata in DynamoDB."""

    def __init__(self) -> None:
        settings = get_settings()
        self._settings = settings
        self._bedrock = boto3.client("bedrock-runtime", region_name=settings.aws_region)
        self._dynamodb = boto3.resource("dynamodb", region_name=settings.aws_region)
        self._extractor = DocumentExtractor()

    def summarize_document(
        self,
        document_id: str,
        user_id: str,
        s3_key: str,
        file_name: str,
    ) -> DocumentSummaryResponse:
        text = self._extractor.extract_text(s3_key=s3_key, file_name=file_name)
        prompt = build_summarization_prompt(file_name=file_name, content=text)

        response = self._bedrock.converse(
            modelId=self._settings.bedrock_model_id,
            system=[{"text": SYSTEM_PROMPT}],
            messages=[{"role": "user", "content": [{"text": prompt}]}],
            inferenceConfig={"maxTokens": 800, "temperature": 0.2},
        )

        raw_text = response["output"]["message"]["content"][0]["text"]
        parsed = json.loads(raw_text)
        generated_at = datetime.now(timezone.utc).isoformat()

        summary_record = DocumentSummaryResponse(
            documentId=document_id,
            summary=str(parsed["summary"]),
            keyPoints=[str(point) for point in parsed.get("keyPoints", [])],
            modelId=self._settings.bedrock_model_id,
            generatedAt=generated_at,
        )

        self._persist_summary(user_id=user_id, summary=summary_record)
        logger.info("Generated Bedrock summary", extra={"document_id": document_id, "user_id": user_id})
        return summary_record

    def get_summary(self, document_id: str) -> DocumentSummaryResponse | None:
        table = self._dynamodb.Table(self._settings.summaries_table_name)
        result = table.get_item(Key={"documentId": document_id})
        item = result.get("Item")
        if not item:
            return None
        return DocumentSummaryResponse(
            documentId=item["documentId"],
            summary=item["summary"],
            keyPoints=item.get("keyPoints", []),
            modelId=item["modelId"],
            generatedAt=item["generatedAt"],
        )

    def _persist_summary(self, user_id: str, summary: DocumentSummaryResponse) -> None:
        summaries_table = self._dynamodb.Table(self._settings.summaries_table_name)
        summaries_table.put_item(Item=summary.model_dump(by_alias=True))

        documents_table = self._dynamodb.Table(self._settings.documents_table_name)
        documents_table.update_item(
            Key={"userId": user_id, "documentId": summary.document_id},
            UpdateExpression="SET #status = :status",
            ExpressionAttributeNames={"#status": "status"},
            ExpressionAttributeValues={":status": "Summarized"},
        )
