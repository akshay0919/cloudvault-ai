"use client"

import { PageHeader } from "@/components/layout/page-header"
import { useCurrentUser } from "@/hooks/use-auth"
import { getFirstName } from "@/utils/format"

export function WelcomeHeader() {
  const { data: user } = useCurrentUser()
  const title = user ? `Welcome back, ${getFirstName(user.name)}` : "Welcome back"
  return <PageHeader title={title} description="Here's what's happening across your vault today." />
}
