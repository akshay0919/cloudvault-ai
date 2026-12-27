from __future__ import annotations

from io import BytesIO
from pathlib import PurePosixPath

import boto3
from docx import Document as DocxDocument
from pypdf import PdfReader

from app.utils.config import get_settings


class DocumentExtractor:
    """Downloads document objects from S3 and extracts plain text for Bedrock inference."""

    def __init__(self) -> None:
        settings = get_settings()
        self._bucket = settings.documents_bucket_name
        self._max_chars = settings.max_input_chars
        self._s3 = boto3.client("s3", region_name=settings.aws_region)

    def extract_text(self, s3_key: str, file_name: str) -> str:
        if not self._bucket:
            raise RuntimeError("DOCUMENTS_BUCKET_NAME is not configured.")

        response = self._s3.get_object(Bucket=self._bucket, Key=s3_key)
        raw_bytes = response["Body"].read()
        suffix = PurePosixPath(file_name).suffix.lower()

        if suffix == ".pdf":
            reader = PdfReader(BytesIO(raw_bytes))
            text = "\n".join(page.extract_text() or "" for page in reader.pages)
        elif suffix == ".docx":
            doc = DocxDocument(BytesIO(raw_bytes))
            text = "\n".join(paragraph.text for paragraph in doc.paragraphs)
        elif suffix == ".txt":
            text = raw_bytes.decode("utf-8", errors="replace")
        else:
            raise ValueError(f"Text extraction is not supported for {suffix or 'unknown'} files yet.")

        normalized = text.strip()
        if not normalized:
            raise ValueError("No readable text content found in the document.")
        return normalized[: self._max_chars]
