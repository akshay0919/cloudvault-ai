from __future__ import annotations

from functools import lru_cache
from typing import Any

import boto3
from boto3.dynamodb.conditions import Key

from common.config import get_settings


@lru_cache(maxsize=1)
def _get_table():
    settings = get_settings()
    dynamodb = boto3.resource("dynamodb", region_name=settings.aws_region)
    return dynamodb.Table(settings.documents_table)


def put_document(item: dict[str, Any]) -> None:
    _get_table().put_item(Item=item)


def get_document(user_id: str, document_id: str) -> dict[str, Any] | None:
    response = _get_table().get_item(Key={"userId": user_id, "documentId": document_id})
    return response.get("Item")


def list_user_documents(user_id: str, limit: int = 50) -> list[dict[str, Any]]:
    response = _get_table().query(
        KeyConditionExpression=Key("userId").eq(user_id),
        Limit=limit,
        ScanIndexForward=False,
    )
    return response.get("Items", [])


def update_document_status(user_id: str, document_id: str, status: str) -> dict[str, Any]:
    response = _get_table().update_item(
        Key={"userId": user_id, "documentId": document_id},
        UpdateExpression="SET #status = :status",
        ExpressionAttributeNames={"#status": "status"},
        ExpressionAttributeValues={":status": status},
        ReturnValues="ALL_NEW",
    )
    return response["Attributes"]


def delete_document_item(user_id: str, document_id: str) -> None:
    _get_table().delete_item(Key={"userId": user_id, "documentId": document_id})
