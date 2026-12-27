import { Amplify, type ResourcesConfig } from "aws-amplify"
import { env } from "@/lib/config"

export interface AwsIntegrationStatus {
  readonly region: string
  readonly s3Configured: boolean
  readonly cognitoConfigured: boolean
  readonly apiConfigured: boolean
  readonly mode: "mock" | "aws"
}

let isConfigured = false

/**
 * Builds the AWS Amplify Cognito configuration from centralized environment settings.
 * Returns null until both Cognito User Pool ID and App Client ID are provided.
 */
export function buildAmplifyConfig(): ResourcesConfig | null {
  const { userPoolId, userPoolClientId } = env.aws.cognito
  if (!userPoolId || !userPoolClientId) return null

  return {
    Auth: {
      Cognito: {
        userPoolId,
        userPoolClientId,
        loginWith: { email: true },
      },
    },
  }
}

/** Configures Amplify Auth against Amazon Cognito once (SSR-safe), if credentials are present. */
export function ensureAmplifyConfigured(): boolean {
  if (isConfigured) return true
  const config = buildAmplifyConfig()
  if (!config) return false

  Amplify.configure(config, { ssr: true })
  isConfigured = true
  return true
}

/** Summarizes active AWS vs mock integration state without exposing sensitive values. */
export function getAwsIntegrationStatus(): AwsIntegrationStatus {
  return {
    region: env.aws.region,
    s3Configured: Boolean(env.aws.s3BucketName),
    cognitoConfigured: env.isCognitoConfigured,
    apiConfigured: Boolean(env.apiBaseUrl),
    mode: env.useMocks ? "mock" : "aws",
  }
}
