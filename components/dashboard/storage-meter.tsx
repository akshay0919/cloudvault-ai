import { STORAGE_CATEGORY_COLORS } from "@/constants/documents"
import { cn } from "@/lib/utils"
import type { StorageUsage } from "@/types"
import { calculatePercentage } from "@/utils/format"

export function StorageMeter({ usage }: { usage: StorageUsage }) {
  const percent = calculatePercentage(usage.usedBytes, usage.totalBytes)
  return (
    <div className="flex flex-col gap-2">
      <div
        className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label="Storage used by file type"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {usage.segments.map((segment) => (
          <div
            key={segment.category}
            className={STORAGE_CATEGORY_COLORS[segment.category]}
            style={{ width: `${(segment.bytes / usage.totalBytes) * 100}%` }}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        {usage.segments.map((segment) => (
          <li key={segment.category} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className={cn("size-2 rounded-full", STORAGE_CATEGORY_COLORS[segment.category])}
              aria-hidden="true"
            />
            {segment.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
