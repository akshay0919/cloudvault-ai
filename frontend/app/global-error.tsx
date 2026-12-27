"use client"

import "./globals.css"
import { ErrorState } from "@/components/shared/error-state"

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en" className="bg-background h-full">
      <body className="flex min-h-full items-center justify-center font-sans">
        <ErrorState description="CloudVault AI hit an unexpected error." onRetry={reset} />
      </body>
    </html>
  )
}
