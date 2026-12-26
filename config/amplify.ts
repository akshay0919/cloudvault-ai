import { Amplify } from "aws-amplify"
import { env } from "./env"

let isConfigured = false

/** Configures Amplify Auth against Amazon Cognito once, if credentials are present. */
export function ensureAmplifyConfigured(): boolean {
  if (isConfigured) return true
  const { userPoolId, userPoolClientId } = env.aws.cognito
  if (!userPoolId || !userPoolClientId) return false

  Amplify.configure(
    {
      Auth: {
        Cognito: {
          userPoolId,
          userPoolClientId,
          loginWith: { email: true },
        },
      },
    },
    { ssr: true },
  )
  isConfigured = true
  return true
}
