"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LogIn, LogOut, Menu, TrainFront, UserPlus, X } from "lucide-react"

import { navLinks } from "@/data/homeData"
import { signOut, useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { data: session, isPending } = useSession()

  async function handleSignOut() {
    await signOut()
    setOpen(false)
    router.push("/")
    router.refresh()
  }

  const firstName = session?.user.name?.split(" ")[0]

  return (
    <header className="sticky top-0 z-50 border-b-2 border-green-800 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-800 text-white">
            <TrainFront className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-base font-bold text-green-950">
              Bangladesh Railway
            </span>
            <span className="block truncate text-[10px] text-gray-500">
              Government of the People&apos;s Republic of Bangladesh
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "border-b-2 border-transparent pb-1 text-sm font-medium text-gray-700 transition-colors hover:text-green-800",
                index === 0 &&
                  pathname === "/" &&
                  "border-green-800 text-green-800"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {isPending ? (
          <div className="hidden h-9 w-36 animate-pulse rounded-lg bg-green-50 md:block" />
        ) : session ? (
          <div className="hidden items-center gap-3 md:flex">
            <span className="max-w-40 truncate text-sm font-medium text-green-900">
              Hi, {firstName || "passenger"}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-sm font-semibold text-green-800 transition-colors hover:bg-green-50"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        ) : (
          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-sm font-semibold text-green-800 transition-colors hover:bg-green-50"
            >
              <UserPlus className="size-4" aria-hidden="true" />
              Sign up
            </Link>
            <Link
              href="/signin"
              className="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              <LogIn className="size-4" aria-hidden="true" />
              Login
            </Link>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-green-200 text-green-900 transition-colors hover:bg-green-50 md:hidden"
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-green-100 bg-white md:hidden"
        >
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-green-50 hover:text-green-800",
                  index === 0 &&
                    pathname === "/" &&
                    "bg-green-50 text-green-800"
                )}
              >
                {link.label}
              </Link>
            ))}

            {session ? (
              <div className="mt-2 flex flex-col gap-2 border-t border-green-100 pt-3">
                <p className="px-3 text-sm text-gray-500">
                  Signed in as{" "}
                  <span className="font-semibold text-green-900">
                    {session.user.email}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-green-800 transition-colors hover:bg-green-50"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            ) : (
              <div className="mt-2 flex flex-col gap-2 border-t border-green-100 pt-3">
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-green-800 transition-colors hover:bg-green-50"
                >
                  <UserPlus className="size-4" aria-hidden="true" />
                  Sign up
                </Link>
                <Link
                  href="/signin"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                >
                  <LogIn className="size-4" aria-hidden="true" />
                  Login
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
