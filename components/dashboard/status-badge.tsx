import { Badge } from "@/components/ui/badge"
import type { DocumentStatus } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const statusStyles: Record<DocumentStatus, { badge: string; dot: string }> = {
  Summarized: { badge: "bg-success/10 text-success-foreground", dot: "bg-success" },
  Processing: { badge: "bg-secondary text-secondary-foreground", dot: "bg-primary animate-pulse" },
  Uploaded: { badge: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
  Failed: { badge: "bg-destructive/10 text-destructive", dot: "bg-destructive" },
}

export function StatusBadge({ status }: { status: DocumentStatus }) {
  const style = statusStyles[status]
  return (
    <Badge className={cn("gap-1.5 rounded-full", style.badge)}>
      <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden="true" />
      {status}
    </Badge>
  )
}
