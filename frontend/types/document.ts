export type DocumentStatus = "Uploaded" | "Processing" | "Summarized" | "Failed"

export type DocumentType = "PDF" | "DOCX" | "XLSX" | "PPTX" | "TXT" | "PNG"

export interface VaultDocument {
  id: string
  name: string
  type: DocumentType
  sizeBytes: number
  /** ISO 8601 timestamp */
  uploadedAt: string
  status: DocumentStatus
  /** Object key in the S3 documents bucket */
  s3Key?: string
}

export interface DocumentSummary {
  documentId: string
  summary: string
  keyPoints: string[]
  /** Bedrock model that produced the summary */
  modelId: string
  /** ISO 8601 timestamp */
  generatedAt: string
}

export interface DocumentListParams {
  status?: DocumentStatus
  search?: string
  limit?: number
  cursor?: string
}

export interface DocumentStats {
  totalDocuments: number
  documentsAddedThisMonth: number
  aiSummaries: number
  aiSummariesGrowthPercent: number
  recentUploads: number
  recentUploadsWindowDays: number
}

export interface PresignedUploadRequest {
  fileName: string
  contentType: string
  sizeBytes: number
}

export interface PresignedUploadResponse {
  documentId: string
  uploadUrl: string
  s3Key: string
  /** ISO 8601 timestamp */
  expiresAt: string
}

export interface UploadDocumentOptions {
  onProgress?: (percent: number) => void
}
