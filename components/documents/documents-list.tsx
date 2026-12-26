"use client"

import type { ReactNode } from "react"
import { useDocuments } from "@/hooks/use-documents"
import type { DocumentListParams } from "@/types"
import { formatNumber } from "@/utils/format"
import { DocumentsTable } from "./documents-table"

interface DocumentsListProps {
  title: string
  /** Defaults to the file count once loaded. */
  description?: string
  params?: DocumentListParams
  action?: ReactNode
}

/** Documents table wired to the documents query. */
export function DocumentsList({ title, description, params, action }: DocumentsListProps) {
  const { data, isPending, error, refetch } = useDocuments(params)

  const fileCount = data ? `${formatNumber(data.total)} files` : "Loading files…"

  return (
    <DocumentsTable
      title={title}
      description={description ?? fileCount}
      documents={data?.items ?? []}
      action={action}
      isLoading={isPending}
      error={error}
      onRetry={() => void refetch()}
    />
  )
}
