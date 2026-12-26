import type { Metadata } from "next"
import { DocumentsTable } from "@/components/dashboard/documents-table"
import { PageHeader } from "@/components/dashboard/page-header"
import { documents } from "@/lib/mock-data"

export const metadata: Metadata = { title: "Documents — CloudVault AI" }

export default function DocumentsPage() {
  return (
    <>
      <PageHeader title="Documents" description="Every file stored in your CloudVault workspace." />
      <DocumentsTable
        title="All Documents"
        description={`${documents.length} files`}
        documents={documents}
      />
    </>
  )
}
