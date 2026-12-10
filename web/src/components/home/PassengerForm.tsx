"use client"

import { useState } from "react"
import { User, Phone, Mail, MapPin, Ticket } from "lucide-react"

import type { ITrain } from "@/types/home"

export interface PassengerInfo {
  fullName: string
  email: string
  phone: string
  address: string
  passengerCount: number
  emergencyContact: string
}

export default function PassengerForm({
  train,
}: {
  train: ITrain | null
}) {
  const [form, setForm] = useState<Partial<PassengerInfo>>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    passengerCount: 1,
    emergencyContact: "",
  })

  const [submitted, setSubmitted] = useState(false)

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSelectChange(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const passengerInfo: PassengerInfo = {
      fullName: form.fullName || "",
      email: form.email || "",
      phone: form.phone || "",
      address: form.address || "",
      passengerCount: form.passengerCount || 1,
      emergencyContact: form.emergencyContact || "",
    }
    setSubmitted(true)
    // Reset form after a short delay
    setTimeout(() => {
      setForm({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        passengerCount: 1,
        emergencyContact: "",
      })
    }, 3000)
  }

  return (
    <section id="book" className="max-w-3xl mx-auto py-12">
      <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-2xl shadow-green-950/20">
        {train ? (
          <div className="mb-6 px-4 pb-4 bg-green-50 rounded-xl">
            <div className="flex items-center gap-2">
              <Ticket className="size-4 text-green-600" aria-hidden="true" />
              <span className="text-sm font-medium text-green-800">
                Booking for {train.name} (No. {train.no})
              </span>
            </div>
            <p className="text-xs text-green-500">
              {train.depart} - {train.arrive} · {train.duration} · 
              Class: {train.className} · Fare: ৳{train.fare}
            </p>
          </div>
        ) : (
          <p className="text-center text-gray-500 mb-6">Select a train to proceed with booking</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="full-name"
                className="block text-sm font-medium text-gray-700 mb-1.5"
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
                className="block text-sm font-medium text-gray-700 mb-1.5"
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
                className="block text-sm font-medium text-gray-700 mb-1.5"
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
                className="block text-sm font-medium text-gray-700 mb-1.5"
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

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="passenger-count"
                className="block text-sm font-medium text-gray-700 mb-1.5"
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
                className="block text-sm font-medium text-gray-700 mb-1.5"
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
            <Ticket className="size-4 me-2 inline-block" aria-hidden="true" />
            {submitted ? "Submitted!" : "Proceed to Payment"}
          </button>
        </form>

        {submitted && (
          <p
            role="status"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-800"
          >
            <Ticket className="size-4" aria-hidden="true" />
            Submitted! Your booking request has been received. Please proceed to payment.
          </p>
        )}
      </div>
    </section>
  )
}