import SearchForm from "@/components/home/SearchForm"
import type { ISearchQuery } from "@/types/home"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1920&q=80"

export default function Hero({
  onSearch,
}: {
  onSearch: (query: ISearchQuery) => void
}) {
  return (
    <section
      id="home"
      className="relative isolate scroll-mt-20 overflow-hidden bg-green-950"
    >
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-45"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-linear-to-r from-green-950/95 via-green-950/85 to-green-900/60"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="mb-3 inline-flex rounded-full bg-green-800/80 px-3 py-1 text-xs font-semibold tracking-wide text-green-50 uppercase">
            Official online booking portal
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Travel Across Bangladesh with Ease
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50/90 sm:text-lg">
            Book your train tickets quickly, safely, and reliably with
            Bangladesh Railway&apos;s official online booking portal.
          </p>
        </div>

        <div className="mt-8">
          <SearchForm onSearch={onSearch} />
        </div>
      </div>
    </section>
  )
}
