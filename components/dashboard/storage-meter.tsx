import { storage } from "@/lib/mock-data"

export function StorageMeter() {
  const percent = Math.round((storage.usedGb / storage.totalGb) * 100)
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
        {storage.breakdown.map((segment) => (
          <div
            key={segment.label}
            className={segment.color}
            style={{ width: `${(segment.gb / storage.totalGb) * 100}%` }}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        {storage.breakdown.map((segment) => (
          <li key={segment.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className={`size-2 rounded-full ${segment.color}`} aria-hidden="true" />
            {segment.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
