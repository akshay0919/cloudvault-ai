import { BYTES_PER_GB, BYTES_PER_KB, BYTES_PER_MB } from "@/constants/documents"
import { ApiError } from "@/lib/api-error"
import type {
  DocumentListParams,
  DocumentStats,
  DocumentSummary,
  PaginatedResponse,
  StorageUsage,
  VaultDocument,
} from "@/types"
import { sleep } from "@/utils/async"
import { getDocumentType } from "@/utils/file"

const MOCK_LATENCY_MS = 350
const MOCK_UPLOAD_LATENCY_MS = 900

const mb = (value: number) => Math.round(value * BYTES_PER_MB)
const kb = (value: number) => Math.round(value * BYTES_PER_KB)
const gb = (value: number) => Math.round(value * BYTES_PER_GB)

const SEED_DOCUMENTS: VaultDocument[] = [
  { id: "doc_01", name: "Q4 Financial Report.pdf", type: "PDF", sizeBytes: mb(4.2), uploadedAt: "2026-12-26T12:00:00.000Z", status: "Processing" },
  { id: "doc_02", name: "Vendor Agreement — Northwind.docx", type: "DOCX", sizeBytes: kb(312), uploadedAt: "2026-12-25T12:00:00.000Z", status: "Summarized" },
  { id: "doc_03", name: "2027 Headcount Plan.xlsx", type: "XLSX", sizeBytes: mb(1.1), uploadedAt: "2026-12-24T12:00:00.000Z", status: "Summarized" },
  { id: "doc_04", name: "Board Deck — January.pptx", type: "PPTX", sizeBytes: mb(18.6), uploadedAt: "2026-12-23T12:00:00.000Z", status: "Uploaded" },
  { id: "doc_05", name: "Security Audit Findings.pdf", type: "PDF", sizeBytes: mb(2.8), uploadedAt: "2026-12-22T12:00:00.000Z", status: "Summarized" },
  { id: "doc_06", name: "Scanned Invoice 88213.png", type: "PNG", sizeBytes: kb(940), uploadedAt: "2026-12-21T12:00:00.000Z", status: "Failed" },
  { id: "doc_07", name: "Meeting Notes — Product Sync.txt", type: "TXT", sizeBytes: kb(14), uploadedAt: "2026-12-20T12:00:00.000Z", status: "Summarized" },
  { id: "doc_08", name: "Employee Handbook v3.pdf", type: "PDF", sizeBytes: mb(6.4), uploadedAt: "2026-12-18T12:00:00.000Z", status: "Summarized" },
]

const BASE_STATS: DocumentStats = {
  totalDocuments: 12483,
  documentsAddedThisMonth: 342,
  aiSummaries: 8921,
  aiSummariesGrowthPercent: 18,
  recentUploads: 57,
  recentUploadsWindowDays: 7,
}

const BASE_STORAGE: StorageUsage = {
  usedBytes: gb(68.4),
  totalBytes: gb(100),
  segments: [
    { category: "pdf", label: "PDFs", bytes: gb(31.2) },
    { category: "office", label: "Office files", bytes: gb(22.7) },
    { category: "image", label: "Images", bytes: gb(10.1) },
    { category: "other", label: "Other", bytes: gb(4.4) },
  ],
}

let documentsStore = [...SEED_DOCUMENTS]
let sessionUploads = 0
let sessionUploadedBytes = 0

function findDocument(id: string) {
  const document = documentsStore.find((doc) => doc.id === id)
  if (!document) {
    throw new ApiError({ status: 404, code: "DOCUMENT_NOT_FOUND", message: "Document not found." })
  }
  return document
}

/** In-memory stand-in for the documents API. State resets on page reload. */
export const mockDocumentsRepository = {
  async list(params: DocumentListParams = {}): Promise<PaginatedResponse<VaultDocument>> {
    await sleep(MOCK_LATENCY_MS)
    const search = params.search?.toLowerCase()
    const items = documentsStore.filter(
      (doc) =>
        (!params.status || doc.status === params.status) &&
        (!search || doc.name.toLowerCase().includes(search)),
    )
    return { items: items.slice(0, params.limit ?? items.length), nextCursor: null, total: items.length }
  },

  async get(id: string): Promise<VaultDocument> {
    await sleep(MOCK_LATENCY_MS)
    return findDocument(id)
  },

  async getStats(): Promise<DocumentStats> {
    await sleep(MOCK_LATENCY_MS)
    return {
      ...BASE_STATS,
      totalDocuments: BASE_STATS.totalDocuments + sessionUploads,
      documentsAddedThisMonth: BASE_STATS.documentsAddedThisMonth + sessionUploads,
      recentUploads: BASE_STATS.recentUploads + sessionUploads,
    }
  },

  async getStorageUsage(): Promise<StorageUsage> {
    await sleep(MOCK_LATENCY_MS)
    return { ...BASE_STORAGE, usedBytes: BASE_STORAGE.usedBytes + sessionUploadedBytes }
  },

  async upload(file: File, onProgress?: (percent: number) => void): Promise<VaultDocument> {
    const type = getDocumentType(file.name)
    if (!type) {
      throw new ApiError({ status: 415, code: "UNSUPPORTED_FILE_TYPE", message: "This file type isn't supported." })
    }
    for (const percent of [25, 50, 75, 100]) {
      await sleep(MOCK_UPLOAD_LATENCY_MS / 4)
      onProgress?.(percent)
    }
    const document: VaultDocument = {
      id: `doc_${crypto.randomUUID().slice(0, 8)}`,
      name: file.name,
      type,
      sizeBytes: file.size,
      uploadedAt: new Date().toISOString(),
      status: "Processing",
    }
    documentsStore = [document, ...documentsStore]
    sessionUploads += 1
    sessionUploadedBytes += file.size
    return document
  },

  async remove(id: string): Promise<void> {
    await sleep(MOCK_LATENCY_MS)
    findDocument(id)
    documentsStore = documentsStore.filter((doc) => doc.id !== id)
  },

  async getSummary(id: string): Promise<DocumentSummary> {
    await sleep(MOCK_LATENCY_MS)
    const document = findDocument(id)
    return {
      documentId: document.id,
      summary: `Mock summary for ${document.name}. Connect Amazon Bedrock to generate real summaries.`,
      keyPoints: ["Key point one", "Key point two", "Key point three"],
      modelId: "mock.summary-model",
      generatedAt: new Date().toISOString(),
    }
  },
}
