import { DOCUMENT_TYPE_BY_EXTENSION } from "@/constants/documents"
import type { DocumentType } from "@/types"

export function getFileExtension(fileName: string) {
  const index = fileName.lastIndexOf(".")
  return index === -1 ? "" : fileName.slice(index + 1).toLowerCase()
}

export function getDocumentType(fileName: string): DocumentType | null {
  return DOCUMENT_TYPE_BY_EXTENSION[getFileExtension(fileName)] ?? null
}
