import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { queryKeys } from "@/constants/query-keys"
import { authService } from "@/services/auth"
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

export function useSignIn() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authService.signIn,
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.auth.currentUser(), user)
      toast.success(`Welcome back, ${getFirstName(user.name)}`)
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
