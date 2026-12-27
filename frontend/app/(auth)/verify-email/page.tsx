import { Suspense } from "react"
import type { Metadata } from "next"
import { VerifyEmailForm } from "@/components/auth/verify-email-form"
import { PageLoader } from "@/components/shared/loading-spinner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = { title: "Verify email" }

export default function VerifyEmailPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Verify your email</CardTitle>
        <CardDescription>Enter the 6-digit verification code sent by Amazon Cognito.</CardDescription>
      </CardHeader>
      <CardContent>
        <Suspense fallback={<PageLoader label="Loading verification form" />}>
          <VerifyEmailForm />
        </Suspense>
      </CardContent>
    </Card>
  )
}
