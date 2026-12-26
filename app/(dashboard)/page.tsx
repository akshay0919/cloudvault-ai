import Link from "next/link"
import { ArrowRight, CloudUpload, Files, HardDrive, Sparkles } from "lucide-react"
import { DocumentsTable } from "@/components/dashboard/documents-table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { StorageMeter } from "@/components/dashboard/storage-meter"
import { documents, stats, storage } from "@/lib/mock-data"

const formatNumber = (n: number) => new Intl.NumberFormat("en-US").format(n)

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Welcome back, Priya"
        description="Here's what's happening across your vault today."
      />

      <section aria-label="Overview" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Documents"
          value={formatNumber(stats.totalDocuments)}
          description={stats.totalDocumentsDelta}
          icon={Files}
        />
        <StatCard
          title="Storage Used"
          value={`${storage.usedGb} GB`}
          description={`of ${storage.totalGb} GB on your plan`}
          icon={HardDrive}
        >
          <StorageMeter />
        </StatCard>
        <StatCard
          title="AI Summaries Generated"
          value={formatNumber(stats.aiSummaries)}
          description={stats.aiSummariesDelta}
          icon={Sparkles}
        />
        <StatCard
          title="Recent Uploads"
          value={formatNumber(stats.recentUploads)}
          description={stats.recentUploadsDelta}
          icon={CloudUpload}
        />
      </section>

      <DocumentsTable
        title="Recent Documents"
        description="Latest files uploaded to your workspace"
        documents={documents.slice(0, 6)}
        action={
          <Link
            href="/documents"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />
    </>
  )
}
