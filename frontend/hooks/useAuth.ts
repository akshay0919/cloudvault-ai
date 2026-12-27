import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { queryKeys } from "@/constants/query-keys"
import { authService } from "@/services/auth.service"
import { getErrorMessage } from "@/utils/errors"
import { getFirstName } from "@/utils/format"

const USER_STALE_TIME_MS = 5 * 60_000

export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.auth.currentUser(),
    queryFn: authService.getCurrentUser,
    staleTime: USER_STALE_TIME_MS,
  })
}

export function useSignUp() {
  return useMutation({
    mutationFn: authService.signUp,
    onSuccess: (result) => {
      if (result.requiresEmailVerification) {
        toast.success("Verification code sent", {
          description: `Check ${result.email} for your 6-digit code.`,
        })
      } else {
        toast.success("Account created")
      }
    },
    onError: (error) => toast.error("Sign up failed", { description: getErrorMessage(error) }),
  })
}

export function useConfirmSignUp() {
  return useMutation({
    mutationFn: authService.confirmSignUp,
    onSuccess: () => {
      toast.success("Email verified", { description: "You can now sign in to your workspace." })
    },
    onError: (error) => toast.error("Verification failed", { description: getErrorMessage(error) }),
  })
}

export function useResendSignUpCode() {
  return useMutation({
    mutationFn: authService.resendSignUpCode,
    onSuccess: ({ destination }) => {
      toast.success("Code resent", { description: `Sent a new verification code to ${destination}.` })
    },
    onError: (error) => toast.error("Couldn't resend code", { description: getErrorMessage(error) }),
  })
}

export function useSignIn() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authService.signIn,
    onSuccess: (result) => {
      if (result.status === "confirmation_required") {
        toast.info("Email verification required", {
          description: "Enter the verification code sent to your email.",
        })
        return
      }
      queryClient.setQueryData(queryKeys.auth.currentUser(), result.user)
      toast.success(`Welcome back, ${getFirstName(result.user.name)}`)
    },
    onError: (error) => toast.error("Sign in failed", { description: getErrorMessage(error) }),
  })
}

export function useSignOut() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authService.signOut,
    onSuccess: () => {
      queryClient.clear()
      toast.success("Signed out")
    },
    onError: (error) => toast.error("Sign out failed", { description: getErrorMessage(error) }),
  })
}

/** Composed authentication hook exposing session state and Cognito mutations. */
export function useAuth() {
  const currentUser = useCurrentUser()
  const signUpMutation = useSignUp()
  const confirmSignUpMutation = useConfirmSignUp()
  const resendCodeMutation = useResendSignUpCode()
  const signInMutation = useSignIn()
  const signOutMutation = useSignOut()

  return {
    user: currentUser.data ?? null,
    isLoading: currentUser.isPending,
    isAuthenticated: Boolean(currentUser.data),
    signUp: signUpMutation,
    confirmSignUp: confirmSignUpMutation,
    resendSignUpCode: resendCodeMutation,
    signIn: signInMutation,
    signOut: signOutMutation,
  }
}
