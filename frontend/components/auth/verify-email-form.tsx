"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ROUTES } from "@/constants/routes"
import { useConfirmSignUp, useResendSignUpCode } from "@/hooks/useAuth"
import { verifyEmailSchema, type VerifyEmailFormValues } from "@/lib/validations/auth"

export function VerifyEmailForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { mutate: confirmSignUp, isPending } = useConfirmSignUp()
  const { mutate: resendCode, isPending: isResending } = useResendSignUpCode()

  const form = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: searchParams.get("email") ?? "", code: "" },
  })

  const onSubmit = (values: VerifyEmailFormValues) =>
    confirmSignUp(values, {
      onSuccess: () => router.push(`${ROUTES.signIn}?email=${encodeURIComponent(values.email)}`),
    })

  const handleResend = async () => {
    const isEmailValid = await form.trigger("email")
    if (!isEmailValid) return
    resendCode({ email: form.getValues("email") })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="verify-email">Email</FieldLabel>
              <Input
                {...field}
                id="verify-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />
        <Controller
          name="code"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="verify-code">Verification code</FieldLabel>
              <Input
                {...field}
                id="verify-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="123456"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? <LoadingSpinner label="Verifying email" /> : null}
          {isPending ? "Verifying…" : "Verify email"}
        </Button>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <button
            type="button"
            onClick={() => void handleResend()}
            disabled={isResending}
            className="font-medium text-primary hover:underline disabled:opacity-50"
          >
            {isResending ? "Resending…" : "Resend code"}
          </button>
          <Link href={ROUTES.signIn} className="hover:underline">
            Back to sign in
          </Link>
        </div>
      </FieldGroup>
    </form>
  )
}
