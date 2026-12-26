import type { ReactNode } from "react"
import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { VaultDocument } from "@/types"
import { formatBytes, formatDate } from "@/utils/format"
import { FileTypeIcon } from "./file-type-icon"
import { StatusBadge } from "./status-badge"
import { UploadButton } from "./upload-button"

const SKELETON_ROW_COUNT = 5

interface DocumentsTableProps {
  title: string
  description: ReactNode
  documents: VaultDocument[]
  action?: ReactNode
  emptyTitle?: string
  emptyDescription?: string
  isLoading?: boolean
  error?: Error | null
  onRetry?: () => void
}

function DocumentsTableHead() {
  return (
    <TableHeader>
      <TableRow className="bg-muted/50 hover:bg-muted/50">
        <TableHead className="pl-5">File Name</TableHead>
        <TableHead className="hidden md:table-cell">Type</TableHead>
        <TableHead className="hidden sm:table-cell">Size</TableHead>
        <TableHead className="hidden lg:table-cell">Upload Date</TableHead>
        <TableHead className="pr-5">Status</TableHead>
      </TableRow>
    </TableHeader>
  )
}

function DocumentRow({ document }: { document: VaultDocument }) {
  const uploadedAt = formatDate(document.uploadedAt)
  return (
    <TableRow>
      <TableCell className="py-3 pl-5">
        <div className="flex min-w-0 items-center gap-3">
          <FileTypeIcon type={document.type} />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-medium text-foreground">{document.name}</span>
            <span className="text-xs text-muted-foreground lg:hidden">{uploadedAt}</span>
          </div>
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <span className="font-mono text-xs text-muted-foreground">{document.type}</span>
      </TableCell>
      <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
        {formatBytes(document.sizeBytes)}
      </TableCell>
      <TableCell className="hidden text-muted-foreground lg:table-cell">{uploadedAt}</TableCell>
      <TableCell className="pr-5">
        <StatusBadge status={document.status} />
      </TableCell>
    </TableRow>
  )
}

function DocumentRowSkeleton() {
  return (
    <TableRow>
      <TableCell className="py-3 pl-5">
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-lg" />
          <Skeleton className="h-4 w-40" />
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Skeleton className="h-3 w-10" />
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <Skeleton className="h-3 w-14" />
      </TableCell>
      <TableCell className="hidden lg:table-cell">
        <Skeleton className="h-4 w-24" />
      </TableCell>
      <TableCell className="pr-5">
        <Skeleton className="h-5 w-20 rounded-full" />
      </TableCell>
    </TableRow>
  )
}

function DocumentsTableBody({
  documents,
  isLoading,
  error,
  onRetry,
  emptyTitle,
  emptyDescription,
}: Omit<DocumentsTableProps, "title" | "description" | "action">) {
  if (error) {
    return <ErrorState title="Couldn't load documents" description={error.message} onRetry={onRetry} />
  }
  if (!isLoading && documents.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} action={<UploadButton />} />
  }
  return (
    <Table aria-busy={isLoading}>
      <DocumentsTableHead />
      <TableBody>
        {isLoading
          ? Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => <DocumentRowSkeleton key={index} />)
          : documents.map((document) => <DocumentRow key={document.id} document={document} />)}
      </TableBody>
    </Table>
  )
}

export function DocumentsTable({ title, description, action, ...bodyProps }: DocumentsTableProps) {
  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <DocumentsTableBody {...bodyProps} />
    </Card>
  )
}
