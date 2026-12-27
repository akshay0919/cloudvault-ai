import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { DocumentStatus } from "@/types"

const STATUS_STYLES: Record<DocumentStatus, { badge: string; dot: string }> = {
  Summarized: { badge: "bg-success/10 text-success-foreground", dot: "bg-success" },
  Processing: { badge: "bg-secondary text-secondary-foreground", dot: "bg-primary animate-pulse" },
  Uploaded: { badge: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
  Failed: { badge: "bg-destructive/10 text-destructive", dot: "bg-destructive" },
}

export function StatusBadge({ status }: { status: DocumentStatus }) {
  const style = STATUS_STYLES[status]
  return (
    <Badge className={cn("gap-1.5 rounded-full", style.badge)}>
      <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden="true" />
      {status}
    </Badge>
  )
}
