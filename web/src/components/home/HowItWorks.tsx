import { steps } from "@/data/homeData"

export default function HowItWorks() {
  return (
    <section className="bg-green-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-green-700 uppercase">
            Simple Process
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-green-950 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-sm text-gray-600">
            Book your Bangladesh Railway ticket in three easy steps.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-2xl border border-green-100 bg-white p-6 text-center shadow-sm"
            >
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-green-800 text-lg font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-green-950">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
