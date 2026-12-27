import { Suspense } from "react"
import type { Metadata } from "next"
import { DocumentsList } from "@/components/documents/documents-list"
import { PageHeader } from "@/components/layout/page-header"
import { PageLoader } from "@/components/shared/loading-spinner"
import type { DocumentStatus } from "@/types"

export const metadata: Metadata = { title: "Documents" }

const VALID_STATUSES: ReadonlySet<DocumentStatus> = new Set([
  "Uploaded",
  "Processing",
  "Summarized",
  "Failed",
])

async function DocumentsContent({ searchParams }: Pick<PageProps<"/documents">, "searchParams">) {
  const { q, status } = await searchParams
  const search = typeof q === "string" && q.trim() ? q.trim() : undefined
  const statusFilter =
    typeof status === "string" && VALID_STATUSES.has(status as DocumentStatus)
      ? (status as DocumentStatus)
      : undefined

  const isSummariesView = statusFilter === "Summarized" && !search
  const pageTitle = isSummariesView ? "AI Summaries" : "Documents"
  const pageDescription = isSummariesView
    ? "Documents processed and summarized by Amazon Bedrock."
    : "Every file stored in your CloudVault workspace."
  const listTitle = search
    ? `Results for “${search}”`
    : statusFilter
      ? `${statusFilter} Documents`
      : "All Documents"

  return (
    <>
      <PageHeader title={pageTitle} description={pageDescription} />
      <DocumentsList
        title={listTitle}
        params={{
          ...(search ? { search } : {}),
          ...(statusFilter ? { status: statusFilter } : {}),
        }}
      />
    </>
  )
}

export default function DocumentsPage({ searchParams }: PageProps<"/documents">) {
  return (
    <Suspense fallback={<PageLoader label="Loading documents" />}>
      <DocumentsContent searchParams={searchParams} />
    </Suspense>
  )
}
