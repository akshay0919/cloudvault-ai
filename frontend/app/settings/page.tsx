"use client"

import { Cloud, Cpu, Shield } from "lucide-react"
import { PageHeader } from "@/components/layout/page-header"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { env } from "@/lib/config"
import { WORKSPACE_NAME } from "@/constants/app"
import { useCurrentUser } from "@/hooks/use-auth"

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b py-3 text-sm last:border-b-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono text-xs text-foreground">{value}</span>
    </div>
  )
}

export default function SettingsPage() {
  const { data: user, isPending } = useCurrentUser()

  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your workspace profile, authentication provider, and AWS integration settings."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="size-4 text-primary" aria-hidden="true" />
                Account & Identity
              </CardTitle>
              <Badge variant="secondary">{env.isCognitoConfigured ? "Amazon Cognito" : "Local Mock"}</Badge>
            </div>
            <CardDescription>Identity details resolved from your active session.</CardDescription>
          </CardHeader>
          <CardContent>
            {isPending ? (
              <div className="flex flex-col gap-3">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-5 w-2/3" />
              </div>
            ) : (
              <div>
                <SettingRow label="Workspace" value={WORKSPACE_NAME} />
                <SettingRow label="Name" value={user?.name ?? "Not signed in"} />
                <SettingRow label="Email" value={user?.email ?? "—"} />
                <SettingRow label="User ID" value={user?.id ?? "—"} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Cloud className="size-4 text-primary" aria-hidden="true" />
                AWS Infrastructure
              </CardTitle>
              <Badge variant="outline">{env.useMocks ? "Mock Mode" : "Live API"}</Badge>
            </div>
            <CardDescription>Runtime configuration injected from NEXT_PUBLIC_* environment variables.</CardDescription>
          </CardHeader>
          <CardContent>
            <SettingRow label="AWS Region" value={env.aws.region} />
            <SettingRow label="S3 Vault Bucket" value={env.aws.s3BucketName ?? "Not configured"} />
            <SettingRow label="API Gateway URL" value={env.apiBaseUrl ?? "In-memory mock"} />
            <SettingRow label="Cognito User Pool" value={env.aws.cognito.userPoolId ?? "Not configured"} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Cpu className="size-4 text-primary" aria-hidden="true" />
              AI Summarization Pipeline
            </CardTitle>
            <CardDescription>
              Uploaded documents are stored via S3 presigned URLs and processed asynchronously by FastAPI + Amazon Bedrock.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SettingRow label="Foundation Model" value="Anthropic Claude 3.5 Sonnet (Bedrock)" />
            <SettingRow label="Metadata Store" value="Amazon DynamoDB" />
            <SettingRow label="Telemetry" value="Amazon CloudWatch" />
          </CardContent>
        </Card>
      </div>
    </>
  )
}
