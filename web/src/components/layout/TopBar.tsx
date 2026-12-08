import { Mail, Phone } from "lucide-react"

import { topBarLinks } from "@/data/homeData"
import Link from "next/link"

export default function TopBar() {
  return (
    <div className="bg-green-950 text-green-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2 text-xs sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="size-3.5" aria-hidden="true" />
            Hotline: 16318
          </span>
          <span className="hidden h-3 w-px bg-green-700 sm:block" aria-hidden="true" />
          <Link
            href="mailto:support@railway.gov.bd"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            support@railway.gov.bd
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {topBarLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <span className="h-3 w-px bg-green-700" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <button type="button" className="font-semibold text-white">
              EN
            </button>
            <span className="text-green-600" aria-hidden="true">
              |
            </span>
            <button type="button" className="transition-colors hover:text-white">
              বাং
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
