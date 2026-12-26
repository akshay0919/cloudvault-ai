import type { DocumentType, StorageCategory } from "@/types"

export const BYTES_PER_KB = 1024
export const BYTES_PER_MB = BYTES_PER_KB ** 2
export const BYTES_PER_GB = BYTES_PER_KB ** 3

export const MAX_UPLOAD_SIZE_BYTES = 50 * BYTES_PER_MB

export const RECENT_DOCUMENTS_LIMIT = 6

/** MIME type → extensions, in the shape react-dropzone's `accept` expects. */
export const ACCEPTED_DOCUMENT_TYPES: Record<string, string[]> = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
  "text/plain": [".txt"],
  "image/png": [".png"],
}

export const DOCUMENT_TYPE_BY_EXTENSION: Record<string, DocumentType> = {
  pdf: "PDF",
  docx: "DOCX",
  xlsx: "XLSX",
  pptx: "PPTX",
  txt: "TXT",
  png: "PNG",
}

export const STORAGE_CATEGORY_COLORS: Record<StorageCategory, string> = {
  pdf: "bg-chart-1",
  office: "bg-chart-2",
  image: "bg-chart-3",
  other: "bg-chart-5",
}
