"use client"

import { ErrorState } from "@/components/shared/error-state"
import { Card } from "@/components/ui/card"

export default function DashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Card className="py-0">
      <ErrorState description={error.message || undefined} onRetry={reset} />
    </Card>
  )
}
