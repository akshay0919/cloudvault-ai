import {
  FileImage,
  FileSpreadsheet,
  FileText,
  FileType,
  Presentation,
  type LucideIcon,
} from "lucide-react"
import type { DocumentType } from "@/lib/mock-data"

const icons: Record<DocumentType, LucideIcon> = {
  PDF: FileText,
  DOCX: FileType,
  XLSX: FileSpreadsheet,
  PPTX: Presentation,
  TXT: FileText,
  PNG: FileImage,
}

export function FileTypeIcon({ type }: { type: DocumentType }) {
  const Icon = icons[type]
  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background text-primary">
      <Icon className="size-4" aria-hidden="true" />
    </div>
  )
}
