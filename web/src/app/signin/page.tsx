import type { Metadata } from "next"

import AuthShell from "@/components/auth/AuthShell"
import SignInForm from "@/components/auth/SignInForm"

export const metadata: Metadata = {
  title: "Sign in | Bangladesh Railway",
  description:
    "Sign in to your Bangladesh Railway account to book tickets and manage your journeys.",
}

export default function SignInPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to book tickets, check live schedules and manage your upcoming journeys."
    >
      <SignInForm />
    </AuthShell>
  )
}
