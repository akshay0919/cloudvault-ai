import { Suspense } from "react"
import type { Metadata } from "next"
import { SignInForm } from "@/components/auth/sign-in-form"
import { PageLoader } from "@/components/shared/loading-spinner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = { title: "Sign in" }

export default function SignInPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Sign in</CardTitle>
        <CardDescription>Access your CloudVault workspace.</CardDescription>
      </CardHeader>
      <CardContent>
        <Suspense fallback={<PageLoader label="Loading sign in" />}>
          <SignInForm />
        </Suspense>
      </CardContent>
    </Card>
  )
}
