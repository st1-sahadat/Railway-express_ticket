"use client"

import { useState, type FormEvent } from "react"
import { CircleCheck, Send } from "lucide-react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
    setEmail("")
  }

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-green-800 px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Get train offers &amp; schedule updates
            </h2>
            <p className="mt-2 text-sm text-green-100">
              Subscribe to receive fare deals, seasonal offers and real-time
              schedule alerts.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row lg:mt-0"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-lg border border-green-600 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-green-300 focus:ring-2 focus:ring-green-300/40"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-900"
            >
              <Send className="size-4" aria-hidden="true" />
              Subscribe
            </button>
          </form>
        </div>

        {subscribed && (
          <p
            role="status"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-800"
          >
            <CircleCheck className="size-4" aria-hidden="true" />
            Subscribed! Please check your email.
          </p>
        )}
      </div>
    </section>
  )
}
