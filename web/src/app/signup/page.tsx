import type { Metadata } from "next"

import AuthShell from "@/components/auth/AuthShell"
import SignUpForm from "@/components/auth/SignUpForm"

export const metadata: Metadata = {
  title: "Create account | Bangladesh Railway",
  description:
    "Create your Bangladesh Railway account to book train tickets online.",
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Register once, then book any train across Bangladesh in a few clicks."
    >
      <SignUpForm />
    </AuthShell>
  )
}
