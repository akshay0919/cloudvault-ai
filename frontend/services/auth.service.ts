import {
  confirmSignUp as amplifyConfirmSignUp,
  fetchAuthSession,
  fetchUserAttributes,
  getCurrentUser as amplifyGetCurrentUser,
  resendSignUpCode as amplifyResendSignUpCode,
  signIn as amplifySignIn,
  signOut as amplifySignOut,
  signUp as amplifySignUp,
} from "aws-amplify/auth"
import { configureAmplify } from "@/lib/amplify"
import { mockAuthRepository } from "@/lib/mocks/auth"
import type {
  ResendCodeInput,
  SignInCredentials,
  SignInResult,
  SignUpInput,
  SignUpResult,
  User,
  VerifyEmailInput,
} from "@/types"

const COGNITO_ERROR_MESSAGES: Record<string, string> = {
  UsernameExistsException: "An account with this email already exists.",
  CodeMismatchException: "That verification code is incorrect. Please check and try again.",
  ExpiredCodeException: "This verification code has expired. Request a new code.",
  NotAuthorizedException: "Incorrect email or password.",
  UserNotFoundException: "No account was found for that email address.",
  UserNotConfirmedException: "Please verify your email address before signing in.",
  LimitExceededException: "Too many attempts. Please wait a moment before trying again.",
  TooManyRequestsException: "Too many requests. Please wait a moment before trying again.",
  InvalidPasswordException: "Password does not meet security requirements.",
}

function getErrorName(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "name" in error && typeof error.name === "string") {
    return error.name
  }
  return undefined
}

function toAuthError(error: unknown): Error {
  const name = getErrorName(error)
  if (name && COGNITO_ERROR_MESSAGES[name]) {
    return new Error(COGNITO_ERROR_MESSAGES[name])
  }
  if (error instanceof Error) return error
  return new Error("Authentication failed. Please try again.")
}

function isCognitoEnabled(): boolean {
  return configureAmplify()
}

export async function signUp(input: SignUpInput): Promise<SignUpResult> {
  if (!isCognitoEnabled()) return mockAuthRepository.signUp(input)

  try {
    const result = await amplifySignUp({
      username: input.email,
      password: input.password,
      options: {
        userAttributes: {
          email: input.email,
          name: input.name,
        },
      },
    })

    return {
      userId: result.userId,
      email: input.email,
      isSignUpComplete: result.isSignUpComplete,
      requiresEmailVerification: result.nextStep.signUpStep === "CONFIRM_SIGN_UP",
    }
  } catch (error) {
    throw toAuthError(error)
  }
}

export async function confirmSignUp(input: VerifyEmailInput): Promise<void> {
  if (!isCognitoEnabled()) return mockAuthRepository.confirmSignUp(input)

  try {
    await amplifyConfirmSignUp({
      username: input.email,
      confirmationCode: input.code.trim(),
    })
  } catch (error) {
    throw toAuthError(error)
  }
}

export async function resendSignUpCode(input: ResendCodeInput): Promise<{ destination: string }> {
  if (!isCognitoEnabled()) return mockAuthRepository.resendSignUpCode(input)

  try {
    const result = await amplifyResendSignUpCode({ username: input.email })
    return { destination: result.destination ?? input.email }
  } catch (error) {
    throw toAuthError(error)
  }
}

export async function signIn(credentials: SignInCredentials): Promise<SignInResult> {
  if (!isCognitoEnabled()) return mockAuthRepository.signIn(credentials)

  try {
    const result = await amplifySignIn({
      username: credentials.email,
      password: credentials.password,
    })

    if (result.nextStep.signInStep === "CONFIRM_SIGN_UP") {
      return { status: "confirmation_required", email: credentials.email }
    }
    if (!result.isSignedIn) {
      throw new Error(`Additional sign-in step required: ${result.nextStep.signInStep}`)
    }

    const user = await getCurrentUser()
    if (!user) throw new Error("Signed in, but the user profile could not be loaded.")
    return { status: "signed_in", user }
  } catch (error) {
    if (getErrorName(error) === "UserNotConfirmedException") {
      return { status: "confirmation_required", email: credentials.email }
    }
    throw toAuthError(error)
  }
}

export async function signOut(): Promise<void> {
  if (!isCognitoEnabled()) return mockAuthRepository.signOut()

  try {
    await amplifySignOut()
  } catch (error) {
    throw toAuthError(error)
  }
}

export async function getCurrentUser(): Promise<User | null> {
  if (!isCognitoEnabled()) return mockAuthRepository.getCurrentUser()

  try {
    const { userId } = await amplifyGetCurrentUser()
    const attributes = await fetchUserAttributes()
    const email = attributes.email ?? ""
    return {
      id: userId,
      email,
      name: attributes.name ?? email,
    }
  } catch {
    return null
  }
}

export async function getAccessToken(): Promise<string | null> {
  if (!isCognitoEnabled()) return null

  try {
    const session = await fetchAuthSession()
    return session.tokens?.accessToken?.toString() ?? null
  } catch {
    return null
  }
}

export const authService = {
  signUp,
  confirmSignUp,
  resendSignUpCode,
  signIn,
  signOut,
  getCurrentUser,
  getAccessToken,
}
