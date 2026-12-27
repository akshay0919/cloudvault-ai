import { z } from "zod"

const optionalString = z
  .string()
  .trim()
  .transform((value) => value || undefined)
  .optional()

const envSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: optionalString.pipe(z.url().optional()),
  NEXT_PUBLIC_USE_MOCKS: optionalString.pipe(z.enum(["true", "false"]).optional()),
  NEXT_PUBLIC_AWS_REGION: optionalString,
  NEXT_PUBLIC_COGNITO_USER_POOL_ID: optionalString,
  NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID: optionalString,
  NEXT_PUBLIC_S3_BUCKET_NAME: optionalString,
})

// Each variable is referenced explicitly so Next.js can inline it into the client bundle.
const parsed = envSchema.safeParse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_USE_MOCKS: process.env.NEXT_PUBLIC_USE_MOCKS,
  NEXT_PUBLIC_AWS_REGION: process.env.NEXT_PUBLIC_AWS_REGION,
  NEXT_PUBLIC_COGNITO_USER_POOL_ID: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID,
  NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID,
  NEXT_PUBLIC_S3_BUCKET_NAME: process.env.NEXT_PUBLIC_S3_BUCKET_NAME,
})

if (!parsed.success) {
  throw new Error(`Invalid environment configuration:\n${z.prettifyError(parsed.error)}`)
}

const vars = parsed.data
const userPoolId = vars.NEXT_PUBLIC_COGNITO_USER_POOL_ID
const userPoolClientId = vars.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID

export interface CognitoConfig {
  readonly userPoolId: string | undefined
  readonly userPoolClientId: string | undefined
}

export interface AwsConfig {
  readonly region: string
  readonly s3BucketName: string | undefined
  readonly cognito: CognitoConfig
}

export interface AppConfig {
  readonly apiBaseUrl: string | undefined
  readonly useMocks: boolean
  readonly aws: AwsConfig
  readonly isCognitoConfigured: boolean
  readonly isDevelopment: boolean
}

export const env: AppConfig = {
  apiBaseUrl: vars.NEXT_PUBLIC_API_BASE_URL,
  /** Mocks stay enabled unless explicitly disabled and an API base URL is configured. */
  useMocks: !vars.NEXT_PUBLIC_API_BASE_URL || vars.NEXT_PUBLIC_USE_MOCKS !== "false",
  aws: {
    region: vars.NEXT_PUBLIC_AWS_REGION ?? "us-east-1",
    s3BucketName: vars.NEXT_PUBLIC_S3_BUCKET_NAME,
    cognito: { userPoolId, userPoolClientId },
  },
  isCognitoConfigured: Boolean(userPoolId && userPoolClientId),
  isDevelopment: process.env.NODE_ENV === "development",
} as const
