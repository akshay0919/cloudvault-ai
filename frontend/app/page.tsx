import Link from "next/link"
import { ArrowRight, Lock, ShieldCheck, Sparkles, Vault } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { APP_DESCRIPTION, APP_NAME } from "@/constants/app"
import { ROUTES } from "@/constants/routes"

const CAPABILITIES = [
  {
    icon: Lock,
    title: "S3 Encrypted Vault",
    description: "Direct-to-S3 presigned uploads with isolated tenant prefixes and DynamoDB metadata indexing.",
  },
  {
    icon: Sparkles,
    title: "Bedrock AI Summaries",
    description: "Asynchronous document extraction and executive summaries powered by Amazon Bedrock and FastAPI.",
  },
  {
    icon: ShieldCheck,
    title: "Cognito Identity",
    description: "Zero-trust JWT authentication via Amazon Cognito and scoped IAM execution policies.",
  },
] as const

export default function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
          <Link href={ROUTES.landing} className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Vault className="size-4" aria-hidden="true" />
            </div>
            <span className="font-semibold tracking-tight text-foreground">{APP_NAME}</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href={ROUTES.signIn} className={buttonVariants({ variant: "ghost", size: "sm" })}>
              Sign in
            </Link>
            <Link href={ROUTES.dashboard} className={buttonVariants({ size: "sm" })}>
              Open Workspace
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-16 px-4 py-16 md:px-6">
        <section className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            AWS-Native Intelligent Document Vault
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Store, organize, and summarize documents at cloud scale.
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">{APP_DESCRIPTION}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href={ROUTES.dashboard} className={buttonVariants({ size: "lg" })}>
              Go to Dashboard
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href={ROUTES.signIn} className={buttonVariants({ variant: "outline", size: "lg" })}>
              Sign in with Cognito
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3" aria-label="Core capabilities">
          {CAPABILITIES.map((item) => (
            <Card key={item.title} className="bg-card">
              <CardHeader className="gap-2">
                <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  <item.icon className="size-4" aria-hidden="true" />
                </div>
                <CardTitle className="text-base font-semibold">{item.title}</CardTitle>
                <CardDescription className="leading-relaxed">{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>
      </main>
    </div>
  )
}
