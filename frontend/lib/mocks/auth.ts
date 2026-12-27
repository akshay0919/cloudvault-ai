import type { SignInCredentials, User } from "@/types"
import { sleep } from "@/utils/async"

const MOCK_LATENCY_MS = 300

const MOCK_USER: User = {
  id: "user_01",
  name: "Priya Raman",
  email: "priya@acme.co",
}

// Starts signed in so the dashboard is usable without Cognito. Resets on page reload.
let sessionUser: User | null = MOCK_USER

export const mockAuthRepository = {
  async getCurrentUser(): Promise<User | null> {
    await sleep(MOCK_LATENCY_MS)
    return sessionUser
  },

  async signIn({ email }: SignInCredentials): Promise<User> {
    await sleep(MOCK_LATENCY_MS * 2)
    sessionUser = { ...MOCK_USER, email }
    return sessionUser
  },

  async signOut(): Promise<void> {
    await sleep(MOCK_LATENCY_MS)
    sessionUser = null
  },
}
