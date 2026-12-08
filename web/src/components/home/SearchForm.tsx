"use client"

import { useState, type FormEvent } from "react"
import { ArrowLeftRight, Search } from "lucide-react"

import { stations, trainClasses } from "@/data/homeData"
import type { ISearchQuery } from "@/types/home"

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-green-600 focus:ring-2 focus:ring-green-600/20"

export default function SearchForm({
  onSearch,
}: {
  onSearch: (query: ISearchQuery) => void
}) {
  const [from, setFrom] = useState("Dhaka")
  const [to, setTo] = useState("Chattogram")
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [travelClass, setTravelClass] = useState("Shovon Chair")

  function handleSwap() {
    setFrom(to)
    setTo(from)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch({ from, to, date, className: travelClass })
    document
      .getElementById("schedule")
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-4 shadow-2xl shadow-green-950/25 sm:p-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_auto_1.2fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label
            htmlFor="from-station"
            className="text-xs font-semibold tracking-wide text-gray-500 uppercase"
          >
            From
          </label>
          <select
            id="from-station"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className={fieldClass}
          >
            {stations.map((station) => (
              <option key={station} value={station}>
                {station}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap From and To stations"
          className="inline-flex size-10 items-center justify-center justify-self-center rounded-full border border-green-200 bg-green-50 text-green-800 transition-colors hover:bg-green-100 lg:mb-0.5"
        >
          <ArrowLeftRight className="size-4" aria-hidden="true" />
        </button>

        <div>
          <label
            htmlFor="to-station"
            className="text-xs font-semibold tracking-wide text-gray-500 uppercase"
          >
            To
          </label>
          <select
            id="to-station"
            value={to}
            onChange={(event) => setTo(event.target.value)}
            className={fieldClass}
          >
            {stations.map((station) => (
              <option key={station} value={station}>
                {station}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="travel-date"
            className="text-xs font-semibold tracking-wide text-gray-500 uppercase"
          >
            Date
          </label>
          <input
            id="travel-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="travel-class"
            className="text-xs font-semibold tracking-wide text-gray-500 uppercase"
          >
            Class
          </label>
          <select
            id="travel-class"
            value={travelClass}
            onChange={(event) => setTravelClass(event.target.value)}
            className={fieldClass}
          >
            {trainClasses.map((trainClass) => (
              <option key={trainClass} value={trainClass}>
                {trainClass}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-10.5 items-center justify-center gap-2 rounded-lg bg-green-800 px-5 text-sm font-semibold text-white transition-colors hover:bg-green-700 lg:mb-0.5"
        >
          <Search className="size-4" aria-hidden="true" />
          Search Trains
        </button>
      </div>
    </form>
  )
}
