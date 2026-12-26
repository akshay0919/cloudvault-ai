import {
  fetchAuthSession,
  fetchUserAttributes,
  getCurrentUser as getCognitoUser,
  signIn as cognitoSignIn,
  signOut as cognitoSignOut,
} from "aws-amplify/auth"
import { ensureAmplifyConfigured } from "@/config/amplify"
import { mockAuthRepository } from "@/lib/mocks/auth"
import type { SignInCredentials, User } from "@/types"

/** Falls back to the mock repository until Cognito env vars are set. */
const isCognitoEnabled = () => ensureAmplifyConfigured()

export async function getCurrentUser(): Promise<User | null> {
  if (!isCognitoEnabled()) return mockAuthRepository.getCurrentUser()
  try {
    const { userId } = await getCognitoUser()
    const attributes = await fetchUserAttributes()
    const email = attributes.email ?? ""
    return { id: userId, email, name: attributes.name ?? email }
  } catch {
    return null
  }
}

export async function signIn(credentials: SignInCredentials): Promise<User> {
  if (!isCognitoEnabled()) return mockAuthRepository.signIn(credentials)

  const result = await cognitoSignIn({ username: credentials.email, password: credentials.password })
  if (!result.isSignedIn) {
    throw new Error(`Additional sign-in step required: ${result.nextStep.signInStep}`)
  }
  const user = await getCurrentUser()
  if (!user) throw new Error("Signed in, but the user profile could not be loaded.")
  return user
}

export async function signOut(): Promise<void> {
  if (!isCognitoEnabled()) return mockAuthRepository.signOut()
  await cognitoSignOut()
}

/** Cognito access token for API Gateway authorizers, or null when signed out / mocked. */
export async function getAccessToken(): Promise<string | null> {
  if (!isCognitoEnabled()) return null
  try {
    const session = await fetchAuthSession()
    return session.tokens?.accessToken?.toString() ?? null
  } catch {
    return null
  }
}
