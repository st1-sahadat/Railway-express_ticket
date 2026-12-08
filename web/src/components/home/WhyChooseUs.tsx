import { Clock, ShieldCheck, Ticket, type LucideIcon } from "lucide-react"

import { features } from "@/data/homeData"
import type { IFeature } from "@/types/home"

const featureIcons: Record<IFeature["icon"], LucideIcon> = {
  ticket: Ticket,
  clock: Clock,
  shield: ShieldCheck,
}

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-green-700 uppercase">
            Our Advantages
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-green-950 sm:text-4xl">
            Why Choose Bangladesh Railway
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = featureIcons[feature.icon]
            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-green-950">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
