"use client"

import type { ReactNode } from "react"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { configureAmplify } from "@/lib/amplify"
import { QueryProvider } from "./query-provider"

// Configure AWS Amplify Gen 2 once on client startup before queries execute.
configureAmplify()

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <TooltipProvider>
        {children}
        <Toaster position="bottom-right" richColors closeButton />
      </TooltipProvider>
    </QueryProvider>
  )
}
