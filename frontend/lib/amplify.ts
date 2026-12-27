import { Amplify, type ResourcesConfig } from "aws-amplify"
import { env } from "@/lib/config"

export interface AmplifyAuthStatus {
  readonly region: string
  readonly cognitoConfigured: boolean
  readonly s3Configured: boolean
  readonly apiConfigured: boolean
}

let isAmplifyConfigured = false

/**
 * Builds the AWS Amplify Gen 2 Cognito configuration from validated environment variables.
 * Returns null when Cognito environment variables are not provided.
 */
export function getAmplifyConfig(): ResourcesConfig | null {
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

/**
 * Configures AWS Amplify Gen 2 once at application startup (idempotent, SSR-enabled).
 * Returns true if Cognito configuration was applied or already active.
 */
export function configureAmplify(): boolean {
  if (isAmplifyConfigured) return true

  const config = getAmplifyConfig()
  if (!config) return false

  Amplify.configure(config, { ssr: true })
  isAmplifyConfigured = true
  return true
}

export function getAmplifyAuthStatus(): AmplifyAuthStatus {
  return {
    region: env.aws.region,
    cognitoConfigured: env.isCognitoConfigured,
    s3Configured: Boolean(env.aws.s3BucketName),
    apiConfigured: Boolean(env.apiBaseUrl),
  }
}
