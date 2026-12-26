import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { DocumentsTable } from "@/components/documents/documents-table"
import { PageHeader } from "@/components/layout/page-header"
import { isLibrarySectionKey, LIBRARY_SECTIONS } from "@/constants/library-sections"

export function generateStaticParams() {
  return Object.keys(LIBRARY_SECTIONS).map((section) => ({ section }))
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const { section } = await params
  return isLibrarySectionKey(section) ? { title: LIBRARY_SECTIONS[section].title } : {}
}

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const { section } = await params
  if (!isLibrarySectionKey(section)) notFound()
  const config = LIBRARY_SECTIONS[section]

  return (
    <>
      <PageHeader title={config.title} description={config.description} />
      <DocumentsTable
        title={config.title}
        description="0 files"
        documents={[]}
        emptyTitle={config.emptyTitle}
        emptyDescription={config.emptyDescription}
      />
    </>
  )
}
