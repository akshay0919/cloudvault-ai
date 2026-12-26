"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { useStorageUsage } from "@/hooks/use-documents"
import { calculatePercentage, formatBytes } from "@/utils/format"

export function SidebarStorageCard() {
  const { data: storage } = useStorageUsage()
  const percent = storage ? calculatePercentage(storage.usedBytes, storage.totalBytes) : 0

  return (
    <div className="flex flex-col gap-2 rounded-lg border bg-background p-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">Storage</span>
        <span className="font-mono text-muted-foreground">{storage ? `${percent}%` : "—"}</span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label="Storage used"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
      {storage ? (
        <p className="text-xs text-muted-foreground">
          {formatBytes(storage.usedBytes)} of {formatBytes(storage.totalBytes)} used
        </p>
      ) : (
        <Skeleton className="h-4 w-32" />
      )}
    </div>
  )
}
