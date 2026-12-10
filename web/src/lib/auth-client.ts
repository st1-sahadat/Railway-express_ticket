import { createAuthClient } from "better-auth/react"

/**
 * The client talks to the Better Auth handler mounted at `/api/auth`, which is
 * backed by the MongoDB cluster (see `lib/auth.ts`). No hardcoded origin, so it
 * works on localhost, preview deployments and production alike.
 */
export const authClient = createAuthClient()

export const { signIn, signUp, signOut, useSession } = authClient
