import type {
  ResendCodeInput,
  SignInCredentials,
  SignInResult,
  SignUpInput,
  SignUpResult,
  User,
  VerifyEmailInput,
} from "@/types"
import { sleep } from "@/utils/async"

const MOCK_LATENCY_MS = 300

const MOCK_USER: User = {
  id: "user_01",
  name: "Priya Raman",
  email: "priya@acme.co",
}

// Starts signed in so the dashboard is usable without Cognito. Resets on page reload.
let sessionUser: User | null = MOCK_USER
const pendingVerifications = new Map<string, { name: string }>()

export const mockAuthRepository = {
  async getCurrentUser(): Promise<User | null> {
    await sleep(MOCK_LATENCY_MS)
    return sessionUser
  },

  async signUp({ name, email }: SignUpInput): Promise<SignUpResult> {
    await sleep(MOCK_LATENCY_MS * 2)
    pendingVerifications.set(email.toLowerCase(), { name })
    return {
      userId: `user_${crypto.randomUUID().slice(0, 8)}`,
      email,
      isSignUpComplete: false,
      requiresEmailVerification: true,
    }
  },

  async confirmSignUp({ email, code }: VerifyEmailInput): Promise<void> {
    await sleep(MOCK_LATENCY_MS)
    if (!/^\d{6}$/.test(code.trim())) {
      throw new Error("Invalid verification code.")
    }
    const pending = pendingVerifications.get(email.toLowerCase())
    pendingVerifications.delete(email.toLowerCase())
    if (pending) {
      sessionUser = { id: `user_${crypto.randomUUID().slice(0, 8)}`, name: pending.name, email }
    }
  },

  async resendSignUpCode({ email }: ResendCodeInput): Promise<{ destination: string }> {
    await sleep(MOCK_LATENCY_MS)
    return { destination: email }
  },

  async signIn({ email }: SignInCredentials): Promise<SignInResult> {
    await sleep(MOCK_LATENCY_MS * 2)
    const normalized = email.toLowerCase()
    if (pendingVerifications.has(normalized)) {
      return { status: "confirmation_required", email }
    }
    sessionUser = { ...MOCK_USER, email }
    return { status: "signed_in", user: sessionUser }
  },

  async signOut(): Promise<void> {
    await sleep(MOCK_LATENCY_MS)
    sessionUser = null
  },
}
