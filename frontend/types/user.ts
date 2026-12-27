export interface User {
  id: string
  name: string
  email: string
}

export interface SignInCredentials {
  email: string
  password: string
}

export interface SignUpInput {
  name: string
  email: string
  password: string
}

export interface VerifyEmailInput {
  email: string
  code: string
}

export interface ResendCodeInput {
  email: string
}

export type SignInResult =
  | { status: "signed_in"; user: User }
  | { status: "confirmation_required"; email: string }

export interface SignUpResult {
  userId?: string
  email: string
  isSignUpComplete: boolean
  requiresEmailVerification: boolean
}
