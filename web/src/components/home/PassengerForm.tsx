"use client"

import { useState } from "react"
import Link from "next/link"
import { Loader2, LockKeyhole, LogIn, Ticket, UserPlus } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import type { ITrain } from "@/types/home"

export interface PassengerInfo {
  fullName: string
  email: string
  phone: string
  address: string
  passengerCount: number
  emergencyContact: string
}

const emptyForm: Partial<PassengerInfo> = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  passengerCount: 1,
  emergencyContact: "",
}

function TrainSummary({ train }: { train: ITrain }) {
  return (
    <div className="mb-6 rounded-xl bg-green-50 px-4 pb-4">
      <div className="flex items-center gap-2">
        <Ticket className="size-4 text-green-600" aria-hidden="true" />
        <span className="text-sm font-medium text-green-800">
          Booking for {train.name} (No. {train.no})
        </span>
      </div>
      <p className="text-xs text-green-500">
        {train.depart} - {train.arrive} · {train.duration} · Class:{" "}
        {train.className} · Fare: ৳{train.fare}
      </p>
    </div>
  )
}

export default function PassengerForm({ train }: { train: ITrain | null }) {
  const { data: session, isPending } = useSession()
  const [form, setForm] = useState<Partial<PassengerInfo>>(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSelectChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    // Reset form after a short delay
    setTimeout(() => {
      setForm(emptyForm)
    }, 3000)
  }

  if (isPending) {
    return (
      <section id="book" className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="flex items-center justify-center gap-2 rounded-2xl bg-white p-10 text-sm text-gray-500 shadow-2xl shadow-green-950/20">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          Checking your session…
        </div>
      </section>
    )
  }

  // Booking is only possible for signed-in passengers, so send guests to the
  // sign-up page instead of showing a form that cannot be completed.
  if (!session) {
    return (
      <section id="book" className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl bg-white p-8 text-center shadow-2xl shadow-green-950/20 sm:p-10">
          {train && <TrainSummary train={train} />}

          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-100 text-green-800">
            <LockKeyhole className="size-7" aria-hidden="true" />
          </span>

          <h2 className="mt-5 text-2xl font-bold tracking-tight text-green-950">
            Sign in to book your ticket
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-600">
            Passenger details and payments are only available to registered
            passengers. Create a free account to continue with this booking.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              <UserPlus className="size-4" aria-hidden="true" />
              Create free account
            </Link>
            <Link
              href="/signin"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-200 px-5 py-3 text-sm font-semibold text-green-800 transition-colors hover:bg-green-50"
            >
              <LogIn className="size-4" aria-hidden="true" />I already have an
              account
            </Link>
          </div>

          <p className="mt-5 text-xs text-gray-500">
            Your account is stored securely in our MongoDB database.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="book" className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl bg-white p-8 shadow-2xl shadow-green-950/20 sm:p-10">
        {train ? (
          <TrainSummary train={train} />
        ) : (
          <p className="mb-6 text-center text-gray-500">
            Select a train to proceed with booking
          </p>
        )}

        <p className="mb-4 text-xs text-gray-500">
          Signed in as{" "}
          <span className="font-semibold text-green-900">
            {session.user.email}
          </span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="full-name"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                id="full-name"
                name="fullName"
                type="text"
                value={form.fullName || ""}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                required
                aria-describedby="full-name-help"
              />
              <p id="full-name-help" className="text-xs text-gray-500">
                Enter the passenger&apos;s full name as per ID
              </p>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email || ""}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                required
                aria-describedby="email-help"
              />
              <p id="email-help" className="text-xs text-gray-500">
                We&apos;ll send the e-ticket to this email
              </p>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone || ""}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                required
                aria-describedby="phone-help"
              />
              <p id="phone-help" className="text-xs text-gray-500">
                For OTP and booking updates
              </p>
            </div>

            <div>
              <label
                htmlFor="address"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Address
              </label>
              <input
                id="address"
                name="address"
                type="text"
                value={form.address || ""}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                aria-describedby="address-help"
              />
              <p id="address-help" className="text-xs text-gray-500">
                Permanent address
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="passenger-count"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Number of Passengers
              </label>
              <select
                id="passenger-count"
                name="passengerCount"
                value={form.passengerCount || "1"}
                onChange={handleSelectChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                required
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
                <option value="5">5+ Passengers</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="emergency-contact"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Emergency Contact
              </label>
              <input
                id="emergency-contact"
                name="emergencyContact"
                type="text"
                value={form.emergencyContact || ""}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
                aria-describedby="emergency-contact-help"
              />
              <p id="emergency-contact-help" className="text-xs text-gray-500">
                Contact person in case of emergency
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-green-800 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
          >
            <Ticket className="me-2 inline-block size-4" aria-hidden="true" />
            {submitted ? "Submitted!" : "Proceed to Payment"}
          </button>
        </form>

        {submitted && (
          <p
            role="status"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-800"
          >
            <Ticket className="size-4" aria-hidden="true" />
            Submitted! Your booking request has been received. Please proceed to
            payment.
          </p>
        )}
      </div>
    </section>
  )
}
