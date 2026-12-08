import { ArrowRight, Clock, Ticket } from "lucide-react"
import { routes } from "@/data/homeData"

export default function PopularRoutes() {
  return (
    <section
      id="book"
      className="scroll-mt-20 border-y border-green-100 bg-green-50 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-wide text-green-700 uppercase">
              Travel Ideas
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-green-950 sm:text-4xl">
              Popular Routes
            </h2>
          </div>
          <a
            href="#schedule"
            className="inline-flex items-center gap-1 text-sm font-semibold text-green-800 transition-colors hover:text-green-600"
          >
            View All Routes
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((route) => (
            <article
              key={route.id}
              className="flex flex-col rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              {route.tag && (
                <span className="mb-3 w-fit rounded-full bg-green-100 px-2.5 py-1 text-[11px] font-semibold text-green-800">
                  {route.tag}
                </span>
              )}
              <h3 className="text-lg font-bold text-green-950">
                {route.from}{" "}
                <span className="text-green-600" aria-hidden="true">
                  →
                </span>{" "}
                {route.to}
              </h3>
              <p className="mt-1 text-sm text-gray-600">{route.trains}</p>

              <div className="mt-4 flex items-center gap-3 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {route.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Ticket className="size-3.5" aria-hidden="true" />
                  From ৳{route.priceFrom}
                </span>
              </div>

              <div className="mt-4 border-t border-green-100 pt-4">
                <a
                  href="#book"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-green-800 transition-colors hover:text-green-600"
                >
                  Book Now
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
