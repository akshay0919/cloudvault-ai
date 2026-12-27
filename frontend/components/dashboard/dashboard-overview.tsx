"use client"

import { CloudUpload, Files, HardDrive, Sparkles } from "lucide-react"
import { useDocumentStats, useStorageUsage } from "@/hooks/use-documents"
import { formatBytes, formatNumber } from "@/utils/format"
import { StatCard } from "./stat-card"
import { StorageMeter } from "./storage-meter"

export function DashboardOverview() {
  const { data: stats, isPending: isStatsPending } = useDocumentStats()
  const { data: storage, isPending: isStoragePending } = useStorageUsage()

  return (
    <section aria-label="Overview" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Documents"
        value={stats && formatNumber(stats.totalDocuments)}
        description={stats && `+${formatNumber(stats.documentsAddedThisMonth)} this month`}
        icon={Files}
        isLoading={isStatsPending}
      />
      <StatCard
        title="Storage Used"
        value={storage && formatBytes(storage.usedBytes)}
        description={storage && `of ${formatBytes(storage.totalBytes)} on your plan`}
        icon={HardDrive}
        isLoading={isStoragePending}
      >
        {storage ? <StorageMeter usage={storage} /> : null}
      </StatCard>
      <StatCard
        title="AI Summaries Generated"
        value={stats && formatNumber(stats.aiSummaries)}
        description={stats && `+${stats.aiSummariesGrowthPercent}% vs last month`}
        icon={Sparkles}
        isLoading={isStatsPending}
      />
      <StatCard
        title="Recent Uploads"
        value={stats && formatNumber(stats.recentUploads)}
        description={stats && `in the last ${stats.recentUploadsWindowDays} days`}
        icon={CloudUpload}
        isLoading={isStatsPending}
      />
    </section>
  )
}
