import { ArrowRight } from "lucide-react"
import { trains } from "@/data/homeData"
import { cn } from "@/lib/utils"
import type { ISearchQuery, ITrain } from "@/types/home"
import Link from "next/link"

const statusStyles: Record<ITrain["status"], string> = {
  "on-time": "bg-green-100 text-green-800",
  delayed: "bg-amber-100 text-amber-800",
  "waiting-list": "bg-red-100 text-red-700",
}
const statusLabels: Record<ITrain["status"], string> = {
  "on-time": "On Time",
  delayed: "Delayed",
  "waiting-list": "Waiting List",
}

export default function TrainSchedule({
  search,
}: {
  search: ISearchQuery | null
}) {
  const heading = search
    ? `${search.from} → ${search.to} • ${search.className} • ${search.date}`
    : "Dhaka → Chattogram"

  return (
    <section id="schedule" className="scroll-mt-20 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-wide text-green-700 uppercase">
              Live Schedule
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-green-950 sm:text-4xl">
              Train Schedule:{" "}
              <span className="text-green-800">{heading}</span>
            </h2>
          </div>
          <p className="text-xs text-gray-500">
            {trains.length} trains found
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-green-50 text-xs tracking-wide text-green-900 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Train No.
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Train Name
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Depart
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Arrive
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Class &amp; Fare
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Book
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {trains.map((train) => (
                <tr
                  key={train.no}
                  className="transition-colors hover:bg-green-50/60"
                >
                  <td className="px-4 py-4 font-semibold text-green-900">
                    {train.no}
                  </td>
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {train.name}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-gray-600">
                    {train.depart}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-gray-600">
                    {train.arrive}
                  </td>
                  <td className="px-4 py-4">
                    <span className="block text-gray-900">{train.className}</span>
                    <span className="text-xs text-gray-500">৳{train.fare}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
                        statusStyles[train.status]
                      )}
                    >
                      {statusLabels[train.status]}
                      {train.delayText ? ` · ${train.delayText}` : ""}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      href="#book"
                      className="inline-flex items-center gap-1 rounded-lg bg-green-800 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-green-700"
                    >
                      Book
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
