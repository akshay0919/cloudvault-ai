import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { VaultDocument } from "@/lib/mock-data"
import { EmptyState } from "./empty-state"
import { FileTypeIcon } from "./file-type-icon"
import { StatusBadge } from "./status-badge"

interface DocumentsTableProps {
  title: string
  description: string
  documents: VaultDocument[]
  action?: React.ReactNode
  emptyTitle?: string
  emptyDescription?: string
}

export function DocumentsTable({
  title,
  description,
  documents,
  action,
  emptyTitle,
  emptyDescription,
}: DocumentsTableProps) {
  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      {documents.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="pl-5">File Name</TableHead>
              <TableHead className="hidden md:table-cell">Type</TableHead>
              <TableHead className="hidden sm:table-cell">Size</TableHead>
              <TableHead className="hidden lg:table-cell">Upload Date</TableHead>
              <TableHead className="pr-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell className="py-3 pl-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <FileTypeIcon type={doc.type} />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-medium text-foreground">{doc.name}</span>
                      <span className="text-xs text-muted-foreground lg:hidden">
                        {doc.uploadedAt}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <span className="font-mono text-xs text-muted-foreground">{doc.type}</span>
                </TableCell>
                <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
                  {doc.size}
                </TableCell>
                <TableCell className="hidden text-muted-foreground lg:table-cell">
                  {doc.uploadedAt}
                </TableCell>
                <TableCell className="pr-5">
                  <StatusBadge status={doc.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Card>
  )
}
