import type { Metadata } from "next"
import { DocumentsList } from "@/components/documents/documents-list"
import { PageHeader } from "@/components/layout/page-header"

export const metadata: Metadata = { title: "Documents" }

export default async function DocumentsPage({ searchParams }: PageProps<"/documents">) {
  const { q } = await searchParams
  const search = typeof q === "string" && q.trim() ? q.trim() : undefined

  return (
    <>
      <PageHeader title="Documents" description="Every file stored in your CloudVault workspace." />
      <DocumentsList
        title={search ? `Results for “${search}”` : "All Documents"}
        params={search ? { search } : undefined}
      />
    </>
  )
}
