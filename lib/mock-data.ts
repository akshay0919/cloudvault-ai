export type DocumentStatus = "Summarized" | "Processing" | "Uploaded" | "Failed"
export type DocumentType = "PDF" | "DOCX" | "XLSX" | "PPTX" | "TXT" | "PNG"

export interface VaultDocument {
  id: string
  name: string
  type: DocumentType
  size: string
  uploadedAt: string
  status: DocumentStatus
}

export const documents: VaultDocument[] = [
  { id: "doc_01", name: "Q4 Financial Report.pdf", type: "PDF", size: "4.2 MB", uploadedAt: "Dec 26, 2026", status: "Processing" },
  { id: "doc_02", name: "Vendor Agreement — Northwind.docx", type: "DOCX", size: "312 KB", uploadedAt: "Dec 25, 2026", status: "Summarized" },
  { id: "doc_03", name: "2027 Headcount Plan.xlsx", type: "XLSX", size: "1.1 MB", uploadedAt: "Dec 24, 2026", status: "Summarized" },
  { id: "doc_04", name: "Board Deck — January.pptx", type: "PPTX", size: "18.6 MB", uploadedAt: "Dec 23, 2026", status: "Uploaded" },
  { id: "doc_05", name: "Security Audit Findings.pdf", type: "PDF", size: "2.8 MB", uploadedAt: "Dec 22, 2026", status: "Summarized" },
  { id: "doc_06", name: "Scanned Invoice 88213.png", type: "PNG", size: "940 KB", uploadedAt: "Dec 21, 2026", status: "Failed" },
  { id: "doc_07", name: "Meeting Notes — Product Sync.txt", type: "TXT", size: "14 KB", uploadedAt: "Dec 20, 2026", status: "Summarized" },
  { id: "doc_08", name: "Employee Handbook v3.pdf", type: "PDF", size: "6.4 MB", uploadedAt: "Dec 18, 2026", status: "Summarized" },
]

export const storage = {
  usedGb: 68.4,
  totalGb: 100,
  breakdown: [
    { label: "PDFs", gb: 31.2, color: "bg-chart-1" },
    { label: "Office files", gb: 22.7, color: "bg-chart-2" },
    { label: "Images", gb: 10.1, color: "bg-chart-3" },
    { label: "Other", gb: 4.4, color: "bg-chart-5" },
  ],
}

export const stats = {
  totalDocuments: 12483,
  totalDocumentsDelta: "+342 this month",
  aiSummaries: 8921,
  aiSummariesDelta: "+18% vs last month",
  recentUploads: 57,
  recentUploadsDelta: "in the last 7 days",
}

export const currentUser = {
  name: "Priya Raman",
  email: "priya@acme.co",
  initials: "PR",
}
