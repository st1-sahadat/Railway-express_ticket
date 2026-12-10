import type { ReactNode } from "react"
import { Clock3, ShieldCheck, TicketCheck, TrainFront } from "lucide-react"

const highlights = [
  {
    icon: TicketCheck,
    title: "Book in under a minute",
    description:
      "Reserve your seat on 300+ daily trains across all 65 districts.",
  },
  {
    icon: Clock3,
    title: "Live schedules & fares",
    description:
      "See real departures, arrivals and class-wise fares before you pay.",
  },
  {
    icon: ShieldCheck,
    title: "Safe and secure",
    description:
      "Your account and bookings are stored securely in our database.",
  },
]

export default function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="bg-green-50 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl shadow-green-950/10 lg:grid-cols-[1.05fr_1fr]">
          <aside className="relative isolate hidden flex-col justify-between overflow-hidden bg-green-950 p-10 text-white lg:flex">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-green-800/40 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -left-16 -z-10 size-80 rounded-full bg-green-700/20 blur-3xl"
            />

            <div>
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-green-800 text-white">
                  <TrainFront className="size-6" aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="block text-base font-bold">
                    Bangladesh Railway
                  </span>
                  <span className="block text-[11px] text-green-200">
                    Government of the People&apos;s Republic of Bangladesh
                  </span>
                </span>
              </div>

              <h2 className="mt-10 text-3xl font-extrabold tracking-tight">
                Your journey across Bangladesh starts here.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-green-100/90">
                One account for every trip — book tickets, follow live schedules
                and keep all of your journeys in one place.
              </p>
            </div>

            <ul className="mt-10 space-y-5">
              {highlights.map((highlight) => (
                <li key={highlight.title} className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-green-800/80 text-green-100">
                    <highlight.icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      {highlight.title}
                    </span>
                    <span className="block text-xs leading-relaxed text-green-100/80">
                      {highlight.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="p-6 sm:p-10">
            <h1 className="text-2xl font-bold tracking-tight text-green-950 sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {description}
            </p>

            <div className="mt-7">{children}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
