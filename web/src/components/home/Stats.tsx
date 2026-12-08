import { stats } from "@/data/homeData"

export default function Stats() {
  return (
    <section className="bg-green-800 py-10 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-extrabold sm:text-4xl">{stat.value}</p>
            <p className="mt-1 text-sm text-green-100">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
