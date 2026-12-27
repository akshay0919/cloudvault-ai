import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ErrorBoundary } from "@/components/shared/error-boundary"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { WelcomeHeader } from "@/components/dashboard/welcome-header"
import { DocumentsList } from "@/components/documents/documents-list"
import { RECENT_DOCUMENTS_LIMIT } from "@/constants/documents"
import { ROUTES } from "@/constants/routes"

export const metadata: Metadata = { title: "Dashboard" }

export default function DashboardPage() {
  return (
    <>
      <WelcomeHeader />
      <ErrorBoundary>
        <DashboardOverview />
      </ErrorBoundary>
      <ErrorBoundary>
        <DocumentsList
          title="Recent Documents"
          description="Latest files uploaded to your workspace"
          params={{ limit: RECENT_DOCUMENTS_LIMIT }}
          action={
            <Link
              href={ROUTES.documents}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
      </ErrorBoundary>
    </>
  )
}
